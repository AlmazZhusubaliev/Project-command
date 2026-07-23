import { GraduationCap, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 font-heading text-lg font-bold text-foreground">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>
              EduChoice <span className="text-primary">Bishkek</span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Каталог колледжей Бишкека и профориентационный тест для абитуриентов 9–11 классов.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-sm font-bold text-foreground">Контакты</h4>
            <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                <a href="mailto:hello@educhoice.kg" className="hover:text-foreground">
                  hello@educhoice.kg
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                <a href="tel:+996700000000" className="hover:text-foreground">
                  +996 (700) 00-00-00
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                г. Бишкек, Кыргызстан
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm font-bold text-foreground">Разделы</h4>
            <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <a href="#home" className="hover:text-foreground">
                  Главная
                </a>
              </li>
              <li>
                <a href="#catalog" className="hover:text-foreground">
                  Каталог колледжей
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-foreground">
                  О проекте и команда
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} EduChoice Bishkek. Учебный проект (MVP). Все права защищены.
        </div>
      </div>
    </footer>
  )
}
