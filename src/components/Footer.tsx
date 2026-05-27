const footerLinks = {
  Product: ["Features", "Pricing", "Integrations", "Changelog", "Docs"],
  Company: ["About", "Blog", "Careers", "Press", "Partners"],
  Resources: ["Community", "Help Center", "Status", "API Reference"],
  Legal: ["Privacy", "Terms", "Security", "Cookie Policy"],
};

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background py-16 dark:border-border-dark">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <span className="text-xl font-bold text-primary">Velocita</span>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Intelligent workflow automation for modern teams.
            </p>
          </div>
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold">{category}</h4>
              <ul className="mt-4 flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row dark:border-border-dark">
          <p className="text-sm text-muted">
            &copy; {new Date().getFullYear()} Velocita. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["X", "GitHub", "LinkedIn", "YouTube"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-sm text-muted transition-colors hover:text-foreground"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
