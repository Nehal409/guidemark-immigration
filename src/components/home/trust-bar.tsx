import { GraduationCap, Shield, Award, BookOpen } from "lucide-react";

const credentials = [
  { icon: GraduationCap, label: "Queen's University", sublabel: "Graduate Diploma" },
  { icon: BookOpen, label: "Purdue University", sublabel: "Master of Public Health" },
  { icon: Shield, label: "RCIC Licensed", sublabel: "Regulated Consultant" },
  { icon: Award, label: "CICC Member", sublabel: "Verified Professional" },
];

export function TrustBar() {
  return (
    <section className="bg-bg-warm py-10 md:py-12 border-b border-border-muted">
      <div className="container-site">
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16">
          {credentials.map((cred) => (
            <div
              key={cred.label}
              className="flex items-center gap-3 group cursor-default"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-bg-muted group-hover:bg-gold/10 transition-colors duration-300">
                <cred.icon className="h-5 w-5 text-text-secondary group-hover:text-gold transition-colors duration-300" />
              </div>
              <div>
                <p className="text-sm font-semibold text-text-primary leading-tight">
                  {cred.label}
                </p>
                <p className="text-xs text-text-secondary">{cred.sublabel}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center mt-6">
          <a
            href="#"
            className="text-xs text-gold hover:text-gold-light transition-colors font-medium"
          >
            Verify credentials on the Public Register →
          </a>
        </p>
      </div>
    </section>
  );
}
