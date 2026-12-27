import { profile } from './content.js'

export function emailDraft({ name, reply, message }) {
  const subject = 'Portfolio inquiry from ' + name.trim()
  const body = [message.trim(), '', name.trim(), reply.trim()].join('\r\n')
  return 'mailto:' + profile.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
}
