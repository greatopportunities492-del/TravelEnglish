import { motion } from "framer-motion";

export default function TravelEnglishCourse() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b132b] via-[#0f1c3f] to-[#05070f] text-white font-sans">
      
      {/* HERO */}
      <section className="px-6 py-24 text-center max-w-5xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-300 via-orange-300 to-yellow-200 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(255,180,80,0.35)]"
        >
          Английский для путешествий
        </motion.h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
          Мечтаете, чтобы ребёнок уверенно говорил за границей — от заказа кофе
          до поиска утраченного чемодана? Этот курс научит живому разговорному
          английскому для реальных путешествий.
        </p>
      </section>

      {/* FOR WHO */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-8">
        <div className="bg-white/5 backdrop-blur rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-semibold mb-4 text-orange-300">
            📌 Для кого курс
          </h3>
          <ul className="text-gray-300 space-y-2">
            <li>Первая группа: 4–5 класс</li>
            <li>Вторая группа: 6–8 класс</li>
          </ul>
        </div>

        <div className="bg-white/5 backdrop-blur rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-semibold mb-4 text-cyan-300">
            ✨ Почему этот курс особенный
          </h3>
          <ul className="text-gray-300 space-y-2">
            <li>Практическая живая речь</li>
            <li>Реальные ситуации путешественника</li>
            <li>Интерактивы и ролевые игры</li>
            <li>Выход на уровень A2–B1 за курс</li>
          </ul>
        </div>
      </section>

      {/* PROGRAM */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-cyan-300 drop-shadow">
          📚 Программа курса
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            ["1. Аэропорт без стресса", "Регистрация, контроль, таможня"],
            ["2. В отеле", "Заселение, помощь, Wi-Fi"],
            ["3. Кафе и рестораны", "Заказ еды и счёт"],
            ["4. На улице", "Ориентирование и просьбы"],
            ["5. Экстренные случаи", "Потеря вещей, здоровье"],
            ["6–8. Туризм", "Экскурсии и развлечения"],
            ["9. Дружба", "Общение с детьми за границей"],
            ["10. Дипломный проект", "Мой идеальный отпуск"],
          ].map(([title, desc], i) => (
            <div
              key={i}
              className="bg-gradient-to-br from-white/10 to-white/5 rounded-2xl p-6 shadow-md hover:scale-[1.02] transition"
            >
              <h4 className="text-xl font-semibold text-yellow-200 mb-2">
                {title}
              </h4>
              <p className="text-gray-300 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* INFO */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-6">
        <div className="bg-white/5 rounded-2xl p-6">
          <h4 className="font-semibold mb-2 text-orange-300">💻 Что потребуется</h4>
          <p className="text-gray-300 text-sm">
            Компьютер или ноутбук, наушники, микрофон, Zoom
          </p>
        </div>

        <div className="bg-white/5 rounded-2xl p-6">
          <h4 className="font-semibold mb-2 text-orange-300">🕒 Расписание</h4>
          <p className="text-gray-300 text-sm">
            Четверг 15:00 — 4–5 класс
            <br />
            Пятница 15:30 — 6–8 класс
          </p>
        </div>

        <div className="bg-white/5 rounded-2xl p-6">
          <h4 className="font-semibold mb-2 text-orange-300">💳 Стоимость</h4>
          <p className="text-gray-300 text-sm">
            Полный курс: 12 000 ₽
            <br />
            Абонемент: 1 300 ₽ / урок
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center bg-gradient-to-t from-[#ff8c42]/10 to-transparent">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-orange-400 to-yellow-300 bg-clip-text text-transparent">
          Набор открыт!
        </h2>
        <p className="text-gray-300 max-w-xl mx-auto mb-10">
          Группы до 6 детей. Места ограничены — запишитесь сейчас, и следующее
          путешествие станет первым, где ребёнок говорит по-английски без страха.
        </p>
        <button className="text-lg px-10 py-6 rounded-2xl bg-gradient-to-r from-orange-400 to-yellow-400 text-black shadow-xl hover:scale-105 transition">
          Записаться на курс
        </button>
      </section>

    </div>
  );
}
