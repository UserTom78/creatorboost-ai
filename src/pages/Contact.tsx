import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Send } from 'lucide-react'
import { useToast } from '@/contexts/ToastContext'
import { Button } from '@/components/ui/Button'

const schema = z.object({
  name: z.string().trim().min(1, 'Enter your name.'),
  email: z.string().trim().email('Enter a valid email.'),
  message: z.string().trim().min(10, 'Tell us a bit more (10+ characters).')
})
type FormValues = z.infer<typeof schema>

export default function Contact() {
  const { showToast } = useToast()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  async function onSubmit() {
    // No backend is wired up yet — this simulates a send so the form is
    // fully functional for UX purposes. Point this at a real endpoint or
    // a service like Formspree when one is available.
    await new Promise((r) => setTimeout(r, 500))
    showToast("Message received — we'll get back to you soon.", 'success')
    reset()
  }

  return (
    <div className="mx-auto max-w-lg px-4 sm:px-6 py-14 md:py-20">
      <h1 className="font-display text-3xl font-semibold tracking-tight mb-2">Contact us</h1>
      <p className="text-base-400 mb-8">Questions, feedback, or a tool you'd like to see next — let us know.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="card p-6 space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1.5">Name</label>
          <input
            id="name"
            className="w-full rounded-xl border border-base-200 dark:border-base-700 bg-transparent px-4 py-2.5 text-sm focus:border-coral-500 outline-none"
            {...register('name')}
          />
          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1.5">Email</label>
          <input
            id="email"
            type="email"
            className="w-full rounded-xl border border-base-200 dark:border-base-700 bg-transparent px-4 py-2.5 text-sm focus:border-coral-500 outline-none"
            {...register('email')}
          />
          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium mb-1.5">Message</label>
          <textarea
            id="message"
            rows={4}
            className="w-full rounded-xl border border-base-200 dark:border-base-700 bg-transparent px-4 py-2.5 text-sm resize-none focus:border-coral-500 outline-none"
            {...register('message')}
          />
          {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>}
        </div>
        <Button type="submit" loading={isSubmitting} className="w-full">
          <Send size={15} /> Send message
        </Button>
      </form>
    </div>
  )
}
