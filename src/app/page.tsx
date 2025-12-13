import MyButton from "./components/MyButton"

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-gray-100">
      {/* Navigation */}
      <nav className="flex justify-between items-center px-6 md:px-12 py-5 bg-black/30 backdrop-blur-md border-b border-purple-500/20">
        <div className="text-lg md:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
          NextJS + Bun
        </div>
        <div className="hidden md:flex gap-8 items-center text-gray-300">
          <a href="#features" className="hover:text-purple-400 transition">ویژگی‌ها</a>
          <a href="#how" className="hover:text-purple-400 transition">نحوهٔ کار</a>
          <a href="#testimonials" className="hover:text-purple-400 transition">نظرات</a>
          <a href="#" className="hover:text-purple-400 transition">درباره</a>
        </div>
        <div className="ml-4">
          <MyButton label="همین حالا شروع کنید" />
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row items-center justify-center min-h-[70vh] px-6 md:px-12 py-12 text-center md:text-left">
        <div className="max-w-2xl md:flex-1 space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
            ساختن وبِ مدرن، ساده و سریع
          </h1>
          <p className="text-lg md:text-xl text-gray-300">
            پروژهٔ نمونه با Next.js، اجرا روی Bun و تست‌های آماده — آماده برای توسعه و استقرار.
          </p>

          <div className="pt-6 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <MyButton label="همین حالا شروع کنید" />
            <a
              href="#features"
              className="px-6 py-3 border-2 border-purple-500 text-purple-300 rounded-lg font-semibold hover:bg-purple-500/10 transition inline-flex items-center"
            >
              دموی رایگان
            </a>
          </div>
        </div>

        <div className="mt-10 md:mt-0 md:flex-1 flex justify-center">
          <div className="w-[320px] h-[220px] rounded-xl bg-gradient-to-br from-purple-700 to-pink-600 shadow-2xl flex items-center justify-center">
            <p className="text-white font-semibold">تصویر نمونه</p>
          </div>
        </div>

        {/* Decorative orb */}
        <div aria-hidden className="absolute -right-32 -bottom-16 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl opacity-60 -z-10"></div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-6 md:px-12 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-12">ویژگی‌ها</h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[
              { icon: "⚡", title: "عملکرد بالا", desc: "اجرای سریع با Bun و بهینه‌سازی از سمت سرور" },
              { icon: "🧪", title: "تست‌پذیر", desc: "پیکربندی تست با Testing Library برای اطمینان کیفیت" },
              { icon: "🎨", title: "طراحی دلنشین", desc: "استایل زیبا با Tailwind و تجربهٔ واکنش‌گرا" },
            ].map((feature, i) => (
              <div
                key={i}
                className="p-6 rounded-lg bg-black/30 border border-purple-500/10 hover:scale-[1.02] transition-transform"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-300">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="px-6 md:px-12 py-16 bg-black/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">چگونه کار می‌کند</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            <div className="p-6 bg-black/30 rounded-lg">
              <div className="text-3xl mb-3">1</div>
              <h4 className="font-semibold text-white">شروع سریع</h4>
              <p className="text-gray-300">یک قالب آماده بردارید و در چند دقیقه راه‌اندازی کنید.</p>
            </div>
            <div className="p-6 bg-black/30 rounded-lg">
              <div className="text-3xl mb-3">2</div>
              <h4 className="font-semibold text-white">توسعه</h4>
              <p className="text-gray-300">کدنویسی کنید، تست بزنید و با اطمینان تغییرات را اعمال کنید.</p>
            </div>
            <div className="p-6 bg-black/30 rounded-lg">
              <div className="text-3xl mb-3">3</div>
              <h4 className="font-semibold text-white">استقرار</h4>
              <p className="text-gray-300">به‌راحتی پروژه را بر روی سرور یا سرویس دلخواه منتشر کنید.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="px-6 md:px-12 py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-white mb-8">نظرات مشتریان</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-black/30 rounded-lg">
              <p className="text-gray-300 mb-4">“این قالب به ما کمک کرد تا در عرض چند روز یک MVP آماده داشته باشیم. تست‌ها کاملاً قابل اعتماد هستند.”</p>
              <p className="font-semibold">— شرکت نمونه</p>
            </div>
            <div className="p-6 bg-black/30 rounded-lg">
              <p className="text-gray-300 mb-4">“عملکرد با Bun واقعا سریع است؛ تجربهٔ توسعه بسیار لذت‌بخش شد.”</p>
              <p className="font-semibold">— توسعه‌دهندهٔ فرانت</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-purple-500/20 bg-black/40 backdrop-blur-md py-8 text-center text-gray-400">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© 2025 NextJS + Bun Testing. ساخته شده با ❤️</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white">قوانین</a>
              <a href="#" className="hover:text-white">حریم خصوصی</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
}
