import MainNav from '../components/MainNav'

const todaysMeals = [
  {
    meal: 'Breakfast',
    time: '07:30 AM',
    items: ['Greek yogurt with berries', 'Whole grain toast', 'Green tea'],
    calories: 320,
    protein: 18,
    carbs: 42,
    fat: 8,
  },
  {
    meal: 'Lunch',
    time: '12:45 PM',
    items: ['Grilled salmon salad', 'Quinoa', 'Olive oil dressing'],
    calories: 485,
    protein: 35,
    carbs: 38,
    fat: 18,
  },
  {
    meal: 'Snack',
    time: '03:30 PM',
    items: ['Apple slices', 'Almond butter'],
    calories: 180,
    protein: 4,
    carbs: 22,
    fat: 9,
  },
]

const nutritionGoals = [
  { label: 'Calories', current: 985, target: 1800, unit: 'kcal' },
  { label: 'Protein', current: 57, target: 90, unit: 'g' },
  { label: 'Carbs', current: 102, target: 200, unit: 'g' },
  { label: 'Fat', current: 35, target: 60, unit: 'g' },
  { label: 'Sodium', current: 1240, target: 1600, unit: 'mg' },
  { label: 'Fiber', current: 18, target: 30, unit: 'g' },
]

const mealPlans = [
  {
    name: 'Mediterranean Heart Health',
    description: 'Rich in omega-3s, fiber, and antioxidants',
    meals: '21 meals/week',
    icon: '🥗',
  },
  {
    name: 'Low Sodium Plan',
    description: 'Optimized for blood pressure management',
    meals: '21 meals/week',
    icon: '🧂',
  },
  {
    name: 'DASH Diet',
    description: 'Dietary Approaches to Stop Hypertension',
    meals: '21 meals/week',
    icon: '❤️',
  },
]

const recipes = [
  {
    title: 'Grilled Salmon with Roasted Vegetables',
    time: '30 min',
    servings: 2,
    heartHealthy: true,
  },
  {
    title: 'Mediterranean Quinoa Bowl',
    time: '25 min',
    servings: 4,
    heartHealthy: true,
  },
  {
    title: 'Lentil Soup with Spinach',
    time: '45 min',
    servings: 6,
    heartHealthy: true,
  },
]

export default function NutritionPage() {
  return (
    <main id="main-content" className="min-h-screen bg-brand-cream text-slate-800">
      <MainNav />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <header className="flex flex-col gap-6 rounded-3xl bg-white/80 p-8 shadow-sm shadow-teal-900/5 backdrop-blur md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-coral">Nutrition</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900 md:text-4xl">Heart-Healthy Eating</h1>
            <p className="mt-4 max-w-2xl text-base text-slate-600">
              Track meals, hit your macros, and discover recipes aligned to your cardiovascular goals.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button className="inline-flex items-center justify-center rounded-full bg-brand-teal px-6 py-3 text-sm font-semibold text-white shadow-brand-lg transition-transform hover:-translate-y-0.5 hover:bg-brand-teal-dark">
              Log Meal
            </button>
            <button className="inline-flex items-center justify-center rounded-full border border-brand-coral-deep px-6 py-3 text-sm font-semibold text-brand-coral-deep transition-colors hover:bg-brand-blush">
              Scan Barcode
            </button>
          </div>
        </header>

        <section className="mt-10 grid gap-6 lg:grid-cols-[2fr,1fr]">
          <div className="space-y-6">
            <div className="rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
              <h2 className="text-xl font-semibold text-slate-900">Today's Meals</h2>
              <div className="mt-6 space-y-4">
                {todaysMeals.map((meal) => (
                  <div key={meal.meal} className="rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-base font-semibold text-slate-900">{meal.meal}</p>
                        <p className="text-xs text-slate-500">{meal.time}</p>
                      </div>
                      <span className="rounded-full bg-brand-teal/10 px-3 py-1 text-xs font-semibold text-brand-teal">
                        {meal.calories} kcal
                      </span>
                    </div>
                    <ul className="mt-3 space-y-1">
                      {meal.items.map((item) => (
                        <li key={item} className="text-sm text-slate-600">
                          • {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex gap-4 text-xs text-slate-500">
                      <span>Protein: {meal.protein}g</span>
                      <span>Carbs: {meal.carbs}g</span>
                      <span>Fat: {meal.fat}g</span>
                    </div>
                  </div>
                ))}
                <button className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-brand-teal/30 bg-brand-foam py-4 text-sm font-semibold text-brand-teal transition hover:border-brand-teal hover:bg-brand-seafoam">
                  <span className="text-xl">+</span>
                  Add Dinner
                </button>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
              <h2 className="text-xl font-semibold text-slate-900">Meal Plans</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {mealPlans.map((plan) => (
                  <div
                    key={plan.name}
                    className="rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-5 transition hover:-translate-y-1 hover:border-brand-teal hover:shadow-brand-lg"
                  >
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-2xl">
                      {plan.icon}
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-slate-900">{plan.name}</h3>
                    <p className="mt-2 text-sm text-slate-600">{plan.description}</p>
                    <p className="mt-2 text-xs text-slate-500">{plan.meals}</p>
                    <button className="mt-4 inline-flex w-full items-center justify-center rounded-full border border-brand-teal px-4 py-2 text-sm font-semibold text-brand-teal transition hover:bg-brand-seafoam">
                      View Plan
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-3xl bg-brand-teal p-6 text-white shadow-brand-lg">
              <h2 className="text-lg font-semibold">Today's Progress</h2>
              <div className="mt-4 space-y-4">
                {nutritionGoals.slice(0, 4).map((goal) => {
                  const percentage = Math.min((goal.current / goal.target) * 100, 100)
                  return (
                    <div key={goal.label}>
                      <div className="flex items-center justify-between text-sm">
                        <span>{goal.label}</span>
                        <span className="font-semibold">
                          {goal.current}/{goal.target} {goal.unit}
                        </span>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/20">
                        <div
                          className="h-full rounded-full bg-white transition-all"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-sm shadow-teal-900/5">
              <h3 className="text-lg font-semibold text-slate-900">Nutrition Insights</h3>
              <div className="mt-4 space-y-3">
                <div className="rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-brand-teal">Sodium</p>
                  <p className="mt-2 text-sm text-slate-600">
                    You're 360mg under your daily sodium target. Great for blood pressure!
                  </p>
                </div>
                <div className="rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-brand-teal">Fiber</p>
                  <p className="mt-2 text-sm text-slate-600">
                    Add 12g more fiber today. Try a serving of lentils or beans.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </section>

        <section className="mt-10 rounded-3xl bg-white p-8 shadow-sm shadow-teal-900/5">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-900">Heart-Healthy Recipes</h2>
            <button className="inline-flex items-center gap-2 text-sm font-semibold text-brand-teal transition hover:text-brand-teal-dark">
              View All
              <span aria-hidden>→</span>
            </button>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recipes.map((recipe) => (
              <div
                key={recipe.title}
                className="rounded-2xl border border-brand-seafoam/70 bg-brand-foam p-5 transition hover:-translate-y-1 hover:border-brand-teal hover:shadow-brand-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-brand-teal/10 px-3 py-1 text-xs font-semibold text-brand-teal">
                    ❤️ Heart-Healthy
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-900">{recipe.title}</h3>
                <div className="mt-2 flex items-center gap-4 text-xs text-slate-500">
                  <span>⏱️ {recipe.time}</span>
                  <span>🍽️ {recipe.servings} servings</span>
                </div>
                <button className="mt-4 inline-flex w-full items-center justify-center rounded-full border border-brand-teal px-4 py-2 text-sm font-semibold text-brand-teal transition hover:bg-brand-seafoam">
                  View Recipe
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
