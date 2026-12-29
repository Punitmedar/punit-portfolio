import { Mail } from "lucide-react"
import { FaGithub, FaLinkedin } from "react-icons/fa"

export function BrandIcon({ name, className }: { name: string; className?: string }) {
  if (name === "github") return <FaGithub className={className} aria-hidden="true" />
  if (name === "linkedin") return <FaLinkedin className={className} aria-hidden="true" />
  return <Mail className={className} aria-hidden="true" />
}
