import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Cpu, HardDrive, MonitorCheck } from "lucide-react";
import { ReactNode } from "react";

export function SystemRequirements() {
  return (
    <section className="pb-16 md:pb-32 md:pt-16 pb-16">
      <div className="@container mx-auto max-w-5xl px-6">
        <div className="text-center">
          <h2 className="text-balance text-4xl font-semibold lg:text-5xl font-bangla">
            সিস্টেম রিকোয়ারমেন্ট
          </h2>
          <p className="mt-4 font-bangla">
            MedixPOS চালানোর জন্য আপনার কম্পিউটারে এই সিস্টেম রিকোয়ারমেন্টগুলো
            থাকতে হবে
          </p>
        </div>
        <div className="@min-4xl:max-w-full @min-4xl:grid-cols-3 mx-auto mt-8 grid max-w-sm gap-6 *:text-center md:mt-16">
          <Card className="group border-0 bg-muted shadow-none">
            <CardHeader className="pb-3">
              <CardDecorator>
                <MonitorCheck className="size-6" aria-hidden />
              </CardDecorator>

              <h3 className="mt-6 font-medium font-bangla">অপারেটিং সিস্টেম</h3>
            </CardHeader>

            <CardContent>
              <p className="text-sm font-bangla">
                Windows 10 অথবা Windows 11 (64-bit) প্রয়োজন। লাইসেন্স
                অ্যাক্টিভেশনের সময় শুধুমাত্র ইন্টারনেট লাগবে।
              </p>
            </CardContent>
          </Card>

          <Card className="group border-0 bg-muted shadow-none">
            <CardHeader className="pb-3">
              <CardDecorator>
                <Cpu className="size-6" aria-hidden />
              </CardDecorator>

              <h3 className="mt-6 font-medium font-bangla">র‍্যাম মেমোরি</h3>
            </CardHeader>

            <CardContent>
              <p className="text-sm font-bangla">
                ন্যূনতম 4GB RAM প্রয়োজন। সর্বোত্তম পারফরম্যান্সের জন্য 8GB RAM
                সুপারিশ করা হয়।
              </p>
            </CardContent>
          </Card>

          <Card className="group border-0 bg-muted shadow-none">
            <CardHeader className="pb-3">
              <CardDecorator>
                <HardDrive className="size-6" aria-hidden />
              </CardDecorator>

              <h3 className="mt-6 font-medium font-bangla">ডিস্ক স্পেস</h3>
            </CardHeader>

            <CardContent>
              <p className="text-sm font-bangla">
                সফটওয়্যার ইনস্টলেশনের জন্য ন্যূনতম 500MB ফ্রি ডিস্ক স্পেস
                প্রয়োজন।
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

const CardDecorator = ({ children }: { children: ReactNode }) => (
  <div
    aria-hidden
    className="relative mx-auto size-36 [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"
  >
    <div className="absolute inset-0 [--border:black] dark:[--border:white] bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:24px_24px] opacity-10" />
    <div className="bg-background absolute inset-0 m-auto flex size-12 items-center justify-center border-t border-l">
      {children}
    </div>
  </div>
);
