import {
  createElement,
  forwardRef,
  type ForwardRefExoticComponent,
  type PropsWithoutRef,
  type ReactNode,
  type RefAttributes,
  type SVGProps,
} from 'react'

/** Framework-neutral icon data: `[tag, attributes][]`. */
export type IconNode = readonly (readonly [
  tag: string,
  attrs: Readonly<Record<string, string>>,
])[]

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  /** Width and height in pixels. Defaults to the 16px pixel grid. */
  size?: number | string
  /** Any CSS color. Icons use `currentColor` by default. */
  color?: string
  /** Accessible name. When omitted the icon is hidden from assistive tech. */
  title?: string
}

/** A generated icon component, typed like `forwardRef<SVGSVGElement, IconProps>`. */
export type IconComponent = ForwardRefExoticComponent<
  PropsWithoutRef<IconProps> & RefAttributes<SVGSVGElement>
>

/**
 * SVG data uses hyphenated attribute names (`fill-rule`), while React expects
 * DOM props (`fillRule`). data-* and aria-* stay hyphenated by spec.
 */
function toReactAttributeName(name: string): string {
  if (name.startsWith('data-') || name.startsWith('aria-')) return name
  return name.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase())
}

const Icon = forwardRef<SVGSVGElement, IconProps & { icon: IconNode }>(
  function Icon({ icon, size = 16, color, title, ...rest }, ref) {
    const children: ReactNode[] = icon.map(([tag, attributes], index) =>
      createElement(tag, {
        key: index,
        ...Object.fromEntries(
          Object.entries(attributes).map(([name, value]) => [toReactAttributeName(name), value]),
        ),
      }),
    )

    if (title) {
      children.push(createElement('title', { key: 'title' }, title))
    }

    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 16 16"
        fill="none"
        color={color}
        aria-hidden={title ? undefined : true}
        role={title ? 'img' : undefined}
        aria-label={title}
        {...rest}
      >
        {children}
      </svg>
    )
  },
)

/** Build a named icon component from generated icon data. Used by the generator. */
export function createIconComponent(icon: IconNode, displayName: string): IconComponent {
  const Component = forwardRef<SVGSVGElement, IconProps>(function IconComponent(props, ref) {
    return <Icon ref={ref} icon={icon} {...props} />
  })

  Component.displayName = displayName
  return Component
}
