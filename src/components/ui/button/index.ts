import { cva, type VariantProps } from 'class-variance-authority'

export { default as Button } from './Button.vue'

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 dark:focus-visible:ring-zinc-300',
  {
    variants: {
      variant: {
        default:
          'bg-zinc-900 text-zinc-50 shadow hover:bg-zinc-900/90 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-50/90',
        destructive:
          'bg-red-500 text-zinc-50 shadow-sm hover:bg-red-500/90 dark:bg-red-900 dark:text-zinc-50 dark:hover:bg-red-900/90',
        outline:
          'border border-zinc-200 bg-white shadow-sm hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-800 dark:hover:text-zinc-50',
        secondary:
          'bg-zinc-100 text-zinc-900 shadow-sm hover:bg-zinc-100/80 dark:bg-zinc-800 dark:text-zinc-50 dark:hover:bg-zinc-800/80',
        ghost:
          'hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50',
        warning:
          'border border-warning/20 text-warning hover:bg-warning-light hover:text-warning-hover dark:border-warning/30 dark:hover:bg-warning-light dark:hover:text-warning-hover',
        'warning-outline':
          'border border-zinc-200 bg-white shadow-sm hover:bg-warning-light hover:text-warning hover:border-warning/20 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-warning-light dark:hover:text-warning dark:hover:border-warning/30',
        add: 'border border-add-button-text/20 bg-add-button text-add-button-text hover:bg-add-button-hover dark:bg-add-button dark:text-add-button-text dark:hover:bg-add-button-hover',
        'add-outline':
          'border border-zinc-200 bg-white shadow-sm hover:bg-add-button hover:text-add-button-text hover:border-add-button-text/20 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-add-button dark:hover:text-add-button-text dark:hover:border-add-button-text/30',
        link: 'text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-50',
        'accent-outline':
          ' border-zinc-200 text-white shadow-sm hover:bg-accent hover:text-accent-hover bg-primary hover:bg-primary/90'
      },
      size: {
        default: 'h-9 px-4 py-2',
        xs: 'h-7 rounded px-2',
        sm: 'h-8 rounded-md px-3 text-xs',
        lg: 'h-10 rounded-md px-8',
        icon: 'h-9 w-9'
      }
    },
    defaultVariants: {
      variant: 'default',
      size: 'default'
    }
  }
)

export type ButtonVariants = VariantProps<typeof buttonVariants>
