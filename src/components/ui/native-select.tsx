import {
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type ReactNode,
  type Ref,
  Children,
  isValidElement,
} from 'react'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'

type ParsedOption = {
  label: string
  optionValue: unknown
  formValue: string
  disabled?: boolean
}

type OptionProps = {
  value?: string | number
  disabled?: boolean
  children?: ReactNode
}

function getTextFromReactNode(node: ReactNode): string {
  if (node == null || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(getTextFromReactNode).join('')
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return getTextFromReactNode(node.props.children)
  }
  return ''
}

function parseOptionChildren(children: ReactNode): ParsedOption[] {
  const options: ParsedOption[] = []

  Children.forEach(children, (child) => {
    if (!isValidElement<OptionProps>(child)) return

    const { value, disabled, children: labelNode } = child.props
    const label = getTextFromReactNode(labelNode)

    if (value === '' || value == null) {
      options.push({ label, optionValue: null, formValue: '', disabled })
      return
    }

    options.push({ label, optionValue: value, formValue: String(value), disabled })
  })

  return options
}

function readValueFromInput(
  input: HTMLInputElement | null,
  options: ParsedOption[],
): unknown {
  if (!input) return null

  const match = options.find((option) => option.formValue === input.value)
  if (match) return match.optionValue

  return input.value === '' ? null : input.value
}

function assignRef<T>(ref: Ref<T> | undefined, node: T | null) {
  if (typeof ref === 'function') ref(node)
  else if (ref) ref.current = node
}

type NativeSelectProps = Omit<React.ComponentPropsWithRef<'select'>, 'children' | 'ref'> & {
  invalid?: boolean
  children: ReactNode
  ref?: Ref<HTMLInputElement>
}

export function NativeSelect({
  className,
  invalid = false,
  children,
  onChange,
  onBlur,
  name,
  disabled,
  id,
  value: controlledValue,
  defaultValue,
  ref,
  required,
  autoComplete,
  form,
}: NativeSelectProps) {
  const options = useMemo(() => parseOptionChildren(children), [children])
  const items = useMemo(
    () => options.map((option) => ({ label: option.label, value: option.optionValue })),
    [options],
  )
  const placeholderOption = options.find((option) => option.optionValue === null)

  const inputRef = useRef<HTMLInputElement | null>(null)
  const mergedInputRef = useCallback(
    (node: HTMLInputElement | null) => {
      inputRef.current = node
      assignRef(ref, node)
    },
    [ref],
  )

  const [selectValue, setSelectValue] = useState<unknown>(() => {
    if (controlledValue !== undefined) {
      if (controlledValue === '' || controlledValue == null) return null
      return controlledValue
    }

    if (defaultValue !== undefined) {
      if (defaultValue === '' || defaultValue == null) return null
      return defaultValue
    }

    return null
  })

  useLayoutEffect(() => {
    if (controlledValue !== undefined) {
      setSelectValue(controlledValue === '' || controlledValue == null ? null : controlledValue)
      return
    }

    setSelectValue(readValueFromInput(inputRef.current, options))
  }, [controlledValue, options, name, disabled])

  const handleValueChange = (nextValue: unknown) => {
    setSelectValue(nextValue)

    const matchedOption = options.find((option) => option.optionValue === nextValue)
    const formValue = matchedOption?.formValue ?? (nextValue == null ? '' : String(nextValue))

    if (inputRef.current) {
      inputRef.current.value = formValue
    }

    onChange?.({
      target: {
        name,
        value: formValue,
        type: 'select-one',
      },
      type: 'change',
    } as ChangeEvent<HTMLSelectElement>)
  }

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      onBlur?.({
        target: { name },
        type: 'blur',
      } as FocusEvent<HTMLSelectElement>)
    }
  }

  return (
    <Select
      key={disabled ? 'disabled' : 'enabled'}
      name={name}
      items={items}
      value={selectValue}
      onValueChange={handleValueChange}
      onOpenChange={handleOpenChange}
      disabled={disabled}
      inputRef={mergedInputRef}
      required={required}
      autoComplete={autoComplete}
      form={form}
    >
      <SelectTrigger
        id={id}
        aria-invalid={invalid}
        className={cn(className)}
      >
        <SelectValue placeholder={placeholderOption?.label ?? 'Seleziona...'} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem
            key={option.formValue === '' ? '__placeholder__' : option.formValue}
            value={option.optionValue}
            label={option.label}
            disabled={option.disabled}
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
