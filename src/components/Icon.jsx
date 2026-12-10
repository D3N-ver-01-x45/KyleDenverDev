import {
  SiPhp,
  SiPython,
  SiCplusplus,
  SiClaude,
  SiGooglegemini,
  SiGit,
  SiGithub,
  SiLinuxmint,
  SiGnubash,
  SiLaravel,
  SiReact,
  SiJavascript,
  SiKotlin,
  SiTailwindcss,
  SiMysql,
  SiLinux,
  SiComptia,
} from 'react-icons/si'
import { FaJava, FaLinkedin } from 'react-icons/fa'
import { LuFileText } from 'react-icons/lu'

const ICONS = {
  php: SiPhp,
  java: FaJava,
  python: SiPython,
  cpp: SiCplusplus,
  claude: SiClaude,
  gemini: SiGooglegemini,
  git: SiGit,
  github: SiGithub,
  mint: SiLinuxmint,
  bash: SiGnubash,
  laravel: SiLaravel,
  react: SiReact,
  javascript: SiJavascript,
  kotlin: SiKotlin,
  tailwind: SiTailwindcss,
  mysql: SiMysql,
  linux: SiLinux,
  comptia: SiComptia,
  linkedin: FaLinkedin,
  office: LuFileText,
}

export default function Icon({ name, className = 'size-4' }) {
  const C = ICONS[name]
  return C ? <C className={className} aria-hidden="true" focusable="false" /> : null
}
