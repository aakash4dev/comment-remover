import { Github, Instagram, Linkedin, Mail, Globe } from "lucide-react"

export default function Footer() {
  return (
    <footer className="mt-12 py-6 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex flex-col items-center justify-center gap-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            © {new Date().getFullYear()} Code Comment Remover by Aakash
          </p>

          <div className="flex items-center gap-6">
            <a
              href="https://aakash4dev.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors"
              aria-label="Website"
            >
              <Globe className="h-5 w-5" />
            </a>

            <a
              href="mailto:aakash4dev.me@gmail.com"
              className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>

            <a
              href="https://instagram.com/aakash4dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5" />
            </a>

            <a
              href="https://github.com/aakash4dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>

            <a
              href="https://linkedin.com/in/aakash4dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>

          <div className="text-xs text-center text-gray-500 dark:text-gray-500 mt-2">
            <p>
              <a href="https://aakash4dev.com" target="_blank" rel="noopener noreferrer" className="hover:underline">
                aakash4dev.com
              </a>{" "}
              |
              <a href="mailto:aakash4dev.me@gmail.com" className="hover:underline ml-2">
                aakash4dev.me@gmail.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

