'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import emailjs from '@emailjs/browser';
import { CircleAlert, CircleCheck, LoaderCircle, ArrowRight } from 'lucide-react';

import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui';
import { cn } from '@/lib/utils';

const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!;
const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!;
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!;

const contactSchema = z.object({
  name: z
    .string()
    .nonempty({ message: 'Name is required' })
    .min(3, { message: 'Name is too short' }),
  email: z
    .string()
    .nonempty({ message: 'Email is required' })
    .email({ message: 'Enter a valid email address' }),
  message: z
    .string()
    .nonempty({ message: 'Message is required' })
    .min(10, { message: 'Message must be at least 10 characters' }),
});

type ContactFormData = z.infer<typeof contactSchema>;
type Status = { type: 'success' | 'error'; text: string } | null;

const ContactForm = () => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<Status>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', message: '' },
  });

  const onSubmit = async (values: ContactFormData) => {
    setLoading(true);
    setStatus(null);
    try {
      const res = await emailjs.send(serviceId, templateId, { ...values }, publicKey);
      if (res.status === 200) {
        setStatus({
          type: 'success',
          text: 'Message sent. I will get back to you soon.',
        });
        reset();
      } else {
        throw new Error(`Unexpected status ${res.status}`);
      }
    } catch (error) {
      console.error(error);
      setStatus({
        type: 'error',
        text: 'Something went wrong. Please try again or email me directly.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
      <div className="mb-6 flex flex-col gap-1">
        <h3 className="text-xl font-semibold tracking-tight">Send a message</h3>
        <p className="text-sm text-muted-foreground">
          Tell me a little about what you are working on.
        </p>
      </div>

      <form className="flex flex-col gap-5" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="name" className="font-mono text-xs uppercase tracking-wider">
              Name
            </Label>
            <Input
              id="name"
              type="text"
              autoComplete="name"
              placeholder="Jane Doe"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'name-error' : undefined}
              {...register('name')}
            />
            {errors.name && (
              <p id="name-error" className="text-xs text-destructive">
                {errors.name.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="email" className="font-mono text-xs uppercase tracking-wider">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="jane@company.com"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
              {...register('email')}
            />
            {errors.email && (
              <p id="email-error" className="text-xs text-destructive">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="message" className="font-mono text-xs uppercase tracking-wider">
            Message
          </Label>
          <Textarea
            id="message"
            placeholder="What are you building, and how can I help?"
            rows={5}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'message-error' : undefined}
            className="resize-y"
            {...register('message')}
          />
          {errors.message && (
            <p id="message-error" className="text-xs text-destructive">
              {errors.message.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <Button type="submit" size="lg" className="group" disabled={loading}>
            {loading ? (
              <>
                Sending
                <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
              </>
            ) : (
              <>
                Send message
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </>
            )}
          </Button>

          {status && (
            <p
              role="status"
              className={cn(
                'flex items-center gap-2 text-sm',
                status.type === 'success' ? 'text-success' : 'text-destructive'
              )}>
              {status.type === 'success' ? (
                <CircleCheck className="size-4 shrink-0" aria-hidden="true" />
              ) : (
                <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
              )}
              {status.text}
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
