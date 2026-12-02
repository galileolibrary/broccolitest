/* ============================================================
   BROCCOLI RECIPES
   tags = which ingredient buttons this recipe shows up under:
   chicken, beef, tofu, shrimp, eggs, cheese, carrots, pasta, rice, mushrooms
   ============================================================ */

const RECIPES = [
  /* ---------- CHICKEN ---------- */
  {
    name: "Chicken & Broccoli Stir-Fry", emoji: "🍗", time: "30 min", serves: 4,
    tags: ["chicken", "carrots", "rice", "mushrooms"],
    ingredients: ["1 lb boneless chicken breast, sliced thin", "4 cups broccoli florets", "1 carrot, sliced thin", "1 cup sliced mushrooms", "3 tbsp soy sauce", "1 tbsp honey", "2 cloves garlic, minced", "1 tsp cornstarch", "1 tbsp oil", "Cooked rice, to serve"],
    steps: ["Stir together soy sauce, honey, garlic, cornstarch and 1/4 cup water.", "Heat oil in a large pan over medium-high heat. Cook the chicken until it is no longer pink and reaches 165°F, about 6 minutes. Move it to a plate.", "Add broccoli, carrot and mushrooms with 2 tbsp water. Cook 4–5 minutes until the broccoli is bright green and just tender.", "Add the chicken and sauce back to the pan and stir until the sauce thickens, about 1 minute.", "Serve over rice."],
  },
  {
    name: "Chicken Broccoli Alfredo", emoji: "🍝", time: "30 min", serves: 4,
    tags: ["chicken", "pasta", "cheese"],
    ingredients: ["12 oz fettuccine", "1 lb chicken breast, cut into bite-size pieces", "3 cups broccoli florets", "2 tbsp butter", "2 cloves garlic, minced", "1 1/2 cups milk or cream", "1 cup grated Parmesan", "Salt and pepper"],
    steps: ["Cook the pasta in salted boiling water. Add the broccoli for the last 3 minutes, then drain both together.", "Meanwhile, melt butter in a large pan and cook the chicken until it reaches 165°F, about 7 minutes.", "Add the garlic and cook 30 seconds. Pour in the milk and bring to a gentle simmer.", "Stir in the Parmesan until melted and smooth. Season with salt and pepper.", "Toss with the pasta and broccoli."],
  },
  {
    name: "Cheesy Chicken Broccoli Rice Bake", emoji: "🧀", time: "50 min", serves: 6,
    tags: ["chicken", "rice", "cheese"],
    ingredients: ["2 cups cooked chicken, chopped", "3 cups cooked rice", "3 cups chopped broccoli", "1 can (10.5 oz) cream of chicken soup", "1 cup milk", "2 cups shredded cheddar", "Salt and pepper"],
    steps: ["Heat the oven to 375°F and grease a 9x13 baking dish.", "Steam or microwave the broccoli for 3 minutes until bright green.", "In a big bowl, mix the chicken, rice, broccoli, soup, milk and 1 1/2 cups of the cheese. Season with salt and pepper.", "Spread in the dish and top with the rest of the cheese.", "Bake 25–30 minutes until bubbly and golden on top."],
  },
  {
    name: "Sheet-Pan Chicken & Broccoli", emoji: "🍗", time: "35 min", serves: 4,
    tags: ["chicken", "carrots"],
    ingredients: ["1 1/2 lb chicken thighs or breasts, cut into chunks", "4 cups broccoli florets", "3 carrots, sliced", "3 tbsp olive oil", "1 tsp garlic powder", "1 tsp paprika", "Salt and pepper", "1 lemon"],
    steps: ["Heat the oven to 425°F.", "On a large sheet pan, toss the chicken, broccoli and carrots with oil, garlic powder, paprika, salt and pepper.", "Spread everything in a single layer.", "Roast 20–25 minutes, stirring once, until the chicken reaches 165°F and the broccoli edges are crispy.", "Squeeze lemon juice over the top before serving."],
  },
  {
    name: "Chicken Broccoli Fried Rice", emoji: "🍳", time: "25 min", serves: 4,
    tags: ["chicken", "rice", "eggs", "carrots"],
    ingredients: ["3 cups cold cooked rice (day-old works best)", "1 cup cooked chicken, diced", "2 cups small broccoli florets", "1 carrot, diced", "2 eggs, beaten", "3 tbsp soy sauce", "2 green onions, sliced", "2 tbsp oil"],
    steps: ["Heat 1 tbsp oil in a large pan. Cook the broccoli and carrot for 4 minutes.", "Push the veggies to the side, add the eggs and scramble until set.", "Add the remaining oil, the rice and the chicken. Stir-fry 3–4 minutes until the rice is hot.", "Add soy sauce and green onions and toss to combine."],
  },
  {
    name: "Teriyaki Chicken Broccoli Bowls", emoji: "🍚", time: "30 min", serves: 4,
    tags: ["chicken", "rice"],
    ingredients: ["1 lb chicken breast, cubed", "4 cups broccoli florets", "1/3 cup soy sauce", "2 tbsp brown sugar", "1 tbsp rice vinegar", "1 tsp grated ginger", "1 tbsp cornstarch", "1 tbsp oil", "Cooked rice", "Sesame seeds"],
    steps: ["Whisk soy sauce, brown sugar, vinegar, ginger, cornstarch and 1/3 cup water to make teriyaki sauce.", "Steam the broccoli for 4 minutes.", "Heat oil in a pan and cook the chicken until it reaches 165°F.", "Pour in the sauce and stir until thick and glossy.", "Serve chicken and broccoli over rice with sesame seeds."],
  },
  {
    name: "Chicken Broccoli Quesadillas", emoji: "🌮", time: "20 min", serves: 4,
    tags: ["chicken", "cheese"],
    ingredients: ["4 large flour tortillas", "1 1/2 cups cooked chicken, shredded", "1 1/2 cups finely chopped broccoli", "2 cups shredded Monterey Jack or cheddar", "1/2 tsp cumin", "Salsa and sour cream, to serve"],
    steps: ["Microwave the broccoli with 1 tbsp water for 2 minutes and drain.", "Mix the chicken, broccoli and cumin.", "Sprinkle cheese on half of each tortilla, add the filling, more cheese, and fold.", "Cook in a dry pan over medium heat 2–3 minutes per side until crisp and melty.", "Cut into wedges and serve with salsa."],
  },
  {
    name: "Lemon Garlic Chicken Broccoli Pasta", emoji: "🍋", time: "25 min", serves: 4,
    tags: ["chicken", "pasta"],
    ingredients: ["12 oz penne", "1 lb chicken breast, sliced", "3 cups broccoli florets", "3 tbsp olive oil", "4 cloves garlic, sliced", "1 lemon (zest and juice)", "Red pepper flakes (optional)", "Salt and pepper"],
    steps: ["Cook the penne, adding broccoli for the last 3 minutes. Save 1/2 cup pasta water, then drain.", "Heat 1 tbsp oil and cook the chicken until it reaches 165°F. Set aside.", "Add the rest of the oil and the garlic to the pan and cook 1 minute.", "Add the pasta, broccoli, chicken, lemon zest and juice, and a splash of pasta water. Toss well.", "Season with salt, pepper and red pepper flakes."],
  },
  {
    name: "Chicken Broccoli Soup", emoji: "🥣", time: "40 min", serves: 6,
    tags: ["chicken", "carrots"],
    ingredients: ["1 tbsp butter", "1 onion, diced", "2 carrots, diced", "2 celery stalks, diced", "6 cups chicken broth", "2 cups cooked chicken, shredded", "3 cups chopped broccoli", "1 tsp dried thyme", "Salt and pepper"],
    steps: ["Melt butter in a big pot and cook the onion, carrots and celery for 6 minutes.", "Add broth and thyme and bring to a boil.", "Add the broccoli and simmer 8 minutes.", "Stir in the chicken and heat through, about 3 minutes.", "Season with salt and pepper."],
  },
  {
    name: "Chicken, Broccoli & Mushroom Skillet", emoji: "🍄", time: "30 min", serves: 4,
    tags: ["chicken", "mushrooms"],
    ingredients: ["1 lb chicken breast, cubed", "3 cups broccoli florets", "8 oz mushrooms, sliced", "2 tbsp butter", "2 cloves garlic, minced", "1/2 cup chicken broth", "1/2 cup cream", "Salt and pepper"],
    steps: ["Melt 1 tbsp butter in a skillet and cook the chicken until it reaches 165°F. Set aside.", "Add the remaining butter and the mushrooms and cook until browned, about 5 minutes.", "Add garlic and broccoli and cook 2 minutes.", "Pour in broth and cream, cover and simmer 4 minutes until the broccoli is tender.", "Stir the chicken back in and season."],
  },

  /* ---------- GROUND BEEF ---------- */
  {
    name: "Ground Beef & Broccoli Stir-Fry", emoji: "🥩", time: "25 min", serves: 4,
    tags: ["beef", "rice", "carrots"],
    ingredients: ["1 lb ground beef", "4 cups broccoli florets", "1 carrot, shredded", "3 cloves garlic, minced", "1/4 cup soy sauce", "2 tbsp brown sugar", "1 tsp sesame oil", "1 tsp cornstarch", "Cooked rice"],
    steps: ["Brown the beef in a large pan, breaking it up, until it reaches 160°F with no pink. Drain the fat.", "Add garlic, broccoli, carrot and 2 tbsp water. Cover and cook 4 minutes.", "Mix soy sauce, brown sugar, sesame oil, cornstarch and 1/4 cup water. Pour it in.", "Stir until the sauce thickens.", "Serve over rice."],
  },
  {
    name: "Cheesy Beef & Broccoli Pasta Skillet", emoji: "🧀", time: "30 min", serves: 6,
    tags: ["beef", "pasta", "cheese"],
    ingredients: ["1 lb ground beef", "8 oz elbow pasta (uncooked)", "3 cups chopped broccoli", "1 can (15 oz) tomato sauce", "2 cups beef broth", "1 tsp Italian seasoning", "1 1/2 cups shredded cheddar"],
    steps: ["Brown the beef in a large deep skillet until it reaches 160°F. Drain.", "Add the uncooked pasta, tomato sauce, broth and seasoning. Bring to a boil.", "Cover and simmer 10 minutes, stirring now and then.", "Add the broccoli, cover and cook 4 more minutes until the pasta is tender.", "Top with cheese, cover until melted."],
  },
  {
    name: "Beef & Broccoli Rice Bowls with Fried Egg", emoji: "🍳", time: "25 min", serves: 4,
    tags: ["beef", "rice", "eggs"],
    ingredients: ["1 lb ground beef", "4 cups broccoli florets", "3 tbsp soy sauce", "1 tbsp honey", "1 tsp grated ginger", "4 eggs", "Cooked rice", "Green onions"],
    steps: ["Brown the beef until it reaches 160°F. Drain.", "Stir in soy sauce, honey and ginger.", "Steam the broccoli for 4 minutes.", "Fry the eggs in a separate pan until the whites are set.", "Build bowls: rice, beef, broccoli, a fried egg and green onions."],
  },
  {
    name: "Beef & Broccoli Lo Mein", emoji: "🍜", time: "25 min", serves: 4,
    tags: ["beef", "pasta", "carrots", "mushrooms"],
    ingredients: ["8 oz lo mein noodles or spaghetti", "1 lb ground beef", "3 cups broccoli florets", "1 carrot, cut into matchsticks", "1 cup sliced mushrooms", "1/4 cup soy sauce", "1 tbsp oyster sauce", "1 tsp sesame oil"],
    steps: ["Cook the noodles and drain.", "Brown the beef until it reaches 160°F. Drain.", "Add broccoli, carrot and mushrooms with 2 tbsp water. Cook 4 minutes.", "Add noodles, soy sauce, oyster sauce and sesame oil. Toss until everything is coated and hot."],
  },
  {
    name: "Beef & Broccoli Stuffed Baked Potatoes", emoji: "🥔", time: "1 hr", serves: 4,
    tags: ["beef", "cheese"],
    ingredients: ["4 large russet potatoes", "1/2 lb ground beef", "2 cups chopped broccoli", "1 cup shredded cheddar", "1/4 cup sour cream", "Salt and pepper"],
    steps: ["Heat the oven to 400°F. Poke the potatoes with a fork and bake 50–60 minutes until soft.", "Brown the beef until it reaches 160°F. Drain and season.", "Steam the broccoli for 4 minutes.", "Split the potatoes, fluff the insides, and fill with beef, broccoli and cheese.", "Return to the oven 5 minutes to melt the cheese. Top with sour cream."],
  },
  {
    name: "Beef & Broccoli Tacos", emoji: "🌮", time: "20 min", serves: 4,
    tags: ["beef", "cheese"],
    ingredients: ["1 lb ground beef", "2 cups finely chopped broccoli", "2 tbsp taco seasoning", "8 small tortillas", "1 cup shredded cheese", "Salsa and lettuce"],
    steps: ["Brown the beef until it reaches 160°F. Drain.", "Add the broccoli, taco seasoning and 1/3 cup water. Simmer 5 minutes until the broccoli is tender.", "Warm the tortillas.", "Fill with the beef mix and top with cheese, salsa and lettuce."],
  },
  {
    name: "Korean-Style Beef Bowls", emoji: "🍚", time: "25 min", serves: 4,
    tags: ["beef", "rice"],
    ingredients: ["1 lb ground beef", "3 cloves garlic, minced", "1/4 cup soy sauce", "2 tbsp brown sugar", "1 tsp sesame oil", "1/2 tsp ground ginger", "4 cups broccoli florets", "Cooked rice", "Sesame seeds and green onions"],
    steps: ["Brown the beef with the garlic until it reaches 160°F. Drain.", "Stir in soy sauce, brown sugar, sesame oil and ginger. Simmer 2 minutes.", "Steam or roast the broccoli until tender.", "Serve the beef and broccoli over rice, topped with sesame seeds and green onions."],
  },
  {
    name: "Beef & Broccoli Shepherd's Pie", emoji: "🥧", time: "1 hr", serves: 6,
    tags: ["beef", "carrots", "cheese"],
    ingredients: ["1 lb ground beef", "1 onion, diced", "2 carrots, diced", "2 cups chopped broccoli", "2 tbsp flour", "1 cup beef broth", "4 cups mashed potatoes", "1 cup shredded cheddar"],
    steps: ["Heat the oven to 400°F.", "Brown the beef with the onion and carrots until the beef reaches 160°F. Drain.", "Sprinkle in the flour, stir, then add the broth and broccoli. Simmer 5 minutes until thick.", "Spread in a baking dish, top with mashed potatoes and cheese.", "Bake 20 minutes until golden."],
  },
  {
    name: "Beef, Mushroom & Broccoli Gravy over Rice", emoji: "🍄", time: "30 min", serves: 4,
    tags: ["beef", "mushrooms", "rice"],
    ingredients: ["1 lb ground beef", "8 oz mushrooms, sliced", "3 cups broccoli florets", "2 tbsp flour", "2 cups beef broth", "1 tbsp Worcestershire sauce", "Cooked rice", "Salt and pepper"],
    steps: ["Brown the beef until it reaches 160°F. Drain, leaving a little fat.", "Add the mushrooms and cook 5 minutes.", "Sprinkle in flour and stir 1 minute. Slowly stir in broth and Worcestershire.", "Add the broccoli, cover and simmer 5 minutes until tender and the gravy is thick.", "Season and serve over rice."],
  },
  {
    name: "Beef & Broccoli Mac and Cheese", emoji: "🧀", time: "30 min", serves: 6,
    tags: ["beef", "pasta", "cheese"],
    ingredients: ["12 oz elbow macaroni", "1 lb ground beef", "3 cups small broccoli florets", "2 tbsp butter", "2 tbsp flour", "2 cups milk", "2 cups shredded cheddar"],
    steps: ["Cook the macaroni, adding broccoli for the last 3 minutes. Drain.", "Brown the beef until it reaches 160°F. Drain.", "In the pasta pot, melt butter, stir in flour for 1 minute, then whisk in milk until thickened.", "Stir in the cheese until smooth.", "Add the pasta, broccoli and beef and stir together."],
  },

  /* ---------- TOFU ---------- */
  {
    name: "Crispy Tofu & Broccoli Stir-Fry", emoji: "🧈", time: "30 min", serves: 4,
    tags: ["tofu", "rice", "carrots"],
    ingredients: ["14 oz extra-firm tofu, pressed and cubed", "2 tbsp cornstarch", "3 tbsp oil", "4 cups broccoli florets", "1 carrot, sliced", "3 tbsp soy sauce", "1 tbsp maple syrup", "2 cloves garlic, minced", "Cooked rice"],
    steps: ["Toss the tofu cubes with cornstarch.", "Fry the tofu in 2 tbsp oil over medium-high heat until golden on all sides, about 8 minutes. Set aside.", "Add the rest of the oil, garlic, broccoli and carrot with 2 tbsp water. Cook 4 minutes.", "Add soy sauce, maple syrup and the tofu. Toss to coat.", "Serve over rice."],
  },
  {
    name: "Peanut Tofu & Broccoli Noodles", emoji: "🥜", time: "25 min", serves: 4,
    tags: ["tofu", "pasta", "carrots"],
    ingredients: ["8 oz spaghetti or rice noodles", "14 oz firm tofu, cubed", "3 cups broccoli florets", "1 carrot, shredded", "1/3 cup peanut butter", "3 tbsp soy sauce", "1 tbsp lime juice", "1 tbsp honey", "Hot water to thin"],
    steps: ["Cook the noodles, adding broccoli for the last 3 minutes. Drain.", "Brown the tofu in a little oil, about 6 minutes.", "Whisk peanut butter, soy sauce, lime juice, honey and hot water until smooth and pourable.", "Toss the noodles, broccoli, carrot and tofu with the sauce."],
  },
  {
    name: "Tofu & Broccoli Fried Rice", emoji: "🍳", time: "25 min", serves: 4,
    tags: ["tofu", "rice", "eggs"],
    ingredients: ["3 cups cold cooked rice", "7 oz firm tofu, crumbled", "2 cups small broccoli florets", "2 eggs, beaten", "1/2 cup peas", "3 tbsp soy sauce", "2 tbsp oil", "Green onions"],
    steps: ["Heat 1 tbsp oil and cook the tofu until golden, about 5 minutes.", "Add broccoli and peas and cook 3 minutes.", "Push to the side and scramble the eggs until set.", "Add the rest of the oil and the rice. Stir-fry 3 minutes.", "Add soy sauce and green onions."],
  },
  {
    name: "Teriyaki Tofu & Broccoli Bowls", emoji: "🍚", time: "30 min", serves: 4,
    tags: ["tofu", "rice"],
    ingredients: ["14 oz extra-firm tofu, cubed", "4 cups broccoli florets", "1/3 cup soy sauce", "2 tbsp brown sugar", "1 tsp grated ginger", "1 tbsp cornstarch", "1 tbsp oil", "Cooked rice"],
    steps: ["Bake the tofu on a lined sheet at 400°F for 25 minutes, flipping once, until golden.", "Steam the broccoli for 4 minutes.", "Simmer soy sauce, brown sugar, ginger, cornstarch and 1/3 cup water until thick.", "Toss the tofu in the sauce and serve with broccoli over rice."],
  },
  {
    name: "Tofu Broccoli Coconut Curry", emoji: "🍛", time: "35 min", serves: 4,
    tags: ["tofu", "rice", "carrots"],
    ingredients: ["14 oz firm tofu, cubed", "1 onion, diced", "2 carrots, sliced", "3 cups broccoli florets", "2 tbsp curry paste or 1 tbsp curry powder", "1 can (13.5 oz) coconut milk", "1 cup vegetable broth", "Cooked rice", "Lime"],
    steps: ["Cook the onion and carrots in a little oil for 5 minutes.", "Stir in the curry paste for 1 minute.", "Add coconut milk and broth and bring to a simmer.", "Add tofu and broccoli and simmer 8 minutes.", "Squeeze in lime and serve over rice."],
  },
  {
    name: "Mushroom Tofu & Broccoli in Garlic Sauce", emoji: "🍄", time: "30 min", serves: 4,
    tags: ["tofu", "mushrooms", "rice"],
    ingredients: ["14 oz firm tofu, cubed", "8 oz mushrooms, sliced", "3 cups broccoli florets", "4 cloves garlic, minced", "3 tbsp soy sauce", "1 tbsp hoisin sauce", "1 tsp cornstarch", "Cooked rice"],
    steps: ["Brown the tofu in oil and set aside.", "Cook the mushrooms until browned, about 5 minutes.", "Add garlic and broccoli with 2 tbsp water. Cover 3 minutes.", "Mix soy sauce, hoisin, cornstarch and 1/4 cup water, then add with the tofu.", "Stir until thick and glossy. Serve over rice."],
  },
  {
    name: "Tofu, Broccoli & Mushroom Scramble", emoji: "🍄", time: "20 min", serves: 2,
    tags: ["tofu", "mushrooms"],
    ingredients: ["14 oz firm tofu", "1 cup chopped broccoli", "1 cup chopped mushrooms", "1/2 tsp turmeric", "1/2 tsp garlic powder", "1 tbsp oil", "Salt and pepper", "Toast, to serve"],
    steps: ["Heat oil and cook the mushrooms and broccoli for 5 minutes.", "Crumble the tofu into the pan with your hands.", "Add turmeric, garlic powder, salt and pepper and stir.", "Cook 5 minutes until hot and lightly golden. Serve with toast."],
  },
  {
    name: "Sheet-Pan Sesame Tofu & Broccoli", emoji: "🧈", time: "35 min", serves: 4,
    tags: ["tofu", "carrots"],
    ingredients: ["14 oz extra-firm tofu, cubed", "4 cups broccoli florets", "2 carrots, sliced", "2 tbsp oil", "3 tbsp soy sauce", "1 tbsp honey", "1 tsp sesame oil", "Sesame seeds"],
    steps: ["Heat the oven to 425°F.", "Toss tofu, broccoli and carrots with oil and 1 tbsp soy sauce on a sheet pan.", "Roast 25 minutes, stirring halfway.", "Mix the rest of the soy sauce, honey and sesame oil. Drizzle over and sprinkle sesame seeds."],
  },
  {
    name: "Tofu & Broccoli Miso Soup", emoji: "🥣", time: "15 min", serves: 4,
    tags: ["tofu", "mushrooms"],
    ingredients: ["4 cups water or vegetable broth", "3 tbsp miso paste", "7 oz silken or firm tofu, small cubes", "1 cup small broccoli florets", "1/2 cup sliced mushrooms", "2 green onions, sliced"],
    steps: ["Bring the water to a simmer. Add broccoli and mushrooms and cook 3 minutes.", "Add the tofu and heat 2 minutes.", "Turn off the heat. Mix the miso with a little hot broth until smooth, then stir it into the pot.", "Top with green onions."],
  },
  {
    name: "Tofu & Broccoli Pad See Ew", emoji: "🍜", time: "30 min", serves: 4,
    tags: ["tofu", "pasta", "eggs"],
    ingredients: ["8 oz wide rice noodles", "7 oz firm tofu, cubed", "3 cups broccoli (or Chinese broccoli), chopped", "2 eggs", "2 tbsp soy sauce", "1 tbsp dark soy or oyster sauce", "1 tsp sugar", "2 cloves garlic", "2 tbsp oil"],
    steps: ["Soak or cook the noodles following the package, then drain.", "Brown the tofu in oil. Add garlic and broccoli and cook 3 minutes.", "Push aside and scramble the eggs.", "Add noodles, both soy sauces and sugar. Toss over high heat until the noodles get a little char."],
  },

  /* ---------- SHRIMP ---------- */
  {
    name: "Garlic Shrimp & Broccoli", emoji: "🍤", time: "20 min", serves: 4,
    tags: ["shrimp", "rice"],
    ingredients: ["1 lb shrimp, peeled and deveined", "4 cups broccoli florets", "4 cloves garlic, minced", "2 tbsp butter", "1 tbsp olive oil", "1 lemon", "Cooked rice", "Salt and pepper"],
    steps: ["Steam the broccoli for 4 minutes.", "Heat butter and oil in a pan. Add garlic for 30 seconds.", "Add the shrimp and cook 2 minutes per side until pink and opaque all the way through.", "Toss in the broccoli and squeeze in lemon juice. Season and serve over rice."],
  },
  {
    name: "Shrimp & Broccoli Alfredo", emoji: "🍝", time: "25 min", serves: 4,
    tags: ["shrimp", "pasta", "cheese"],
    ingredients: ["12 oz fettuccine", "1 lb shrimp, peeled", "3 cups broccoli florets", "2 tbsp butter", "2 cloves garlic", "1 1/2 cups cream or milk", "1 cup grated Parmesan"],
    steps: ["Cook the pasta, adding broccoli for the last 3 minutes. Drain.", "Cook the shrimp in butter until pink and opaque, about 3 minutes. Set aside.", "Add garlic, then cream. Simmer 2 minutes.", "Stir in Parmesan until smooth. Toss with pasta, broccoli and shrimp."],
  },
  {
    name: "Shrimp & Broccoli Fried Rice", emoji: "🍳", time: "25 min", serves: 4,
    tags: ["shrimp", "rice", "eggs", "carrots"],
    ingredients: ["3 cups cold cooked rice", "1/2 lb small shrimp, peeled", "2 cups small broccoli florets", "1 carrot, diced", "2 eggs, beaten", "3 tbsp soy sauce", "2 tbsp oil"],
    steps: ["Cook the shrimp in 1 tbsp oil until pink and opaque. Set aside.", "Cook broccoli and carrot 4 minutes.", "Scramble the eggs in the same pan.", "Add the rest of the oil, rice and shrimp. Stir-fry 3 minutes, then add soy sauce."],
  },
  {
    name: "Lemon Shrimp & Broccoli Pasta", emoji: "🍋", time: "20 min", serves: 4,
    tags: ["shrimp", "pasta"],
    ingredients: ["12 oz spaghetti", "1 lb shrimp, peeled", "3 cups broccoli florets", "3 tbsp olive oil", "3 cloves garlic", "1 lemon (zest and juice)", "Parsley", "Salt and pepper"],
    steps: ["Cook the pasta, adding broccoli for the last 3 minutes. Save 1/2 cup water, then drain.", "Cook the garlic in oil 1 minute, then add shrimp and cook until pink and opaque.", "Add pasta, broccoli, lemon zest and juice, and a splash of pasta water.", "Toss, season and top with parsley."],
  },
  {
    name: "Shrimp, Mushroom & Broccoli Stir-Fry", emoji: "🍄", time: "20 min", serves: 4,
    tags: ["shrimp", "mushrooms", "rice"],
    ingredients: ["1 lb shrimp, peeled", "3 cups broccoli florets", "1 cup sliced mushrooms", "3 tbsp soy sauce", "1 tbsp oyster sauce", "1 tsp cornstarch", "1 tsp grated ginger", "1 tbsp oil", "Cooked rice"],
    steps: ["Cook the shrimp in oil until pink and opaque. Set aside.", "Add broccoli and mushrooms with 2 tbsp water and cook 4 minutes.", "Mix soy sauce, oyster sauce, cornstarch, ginger and 1/4 cup water. Pour in.", "Add the shrimp back and stir until glossy. Serve over rice."],
  },
  {
    name: "Sheet-Pan Shrimp & Broccoli", emoji: "🍤", time: "20 min", serves: 4,
    tags: ["shrimp"],
    ingredients: ["1 lb shrimp, peeled", "4 cups broccoli florets", "2 tbsp olive oil", "1 tsp garlic powder", "1 tsp paprika", "1/2 tsp salt", "1 lemon"],
    steps: ["Heat the oven to 425°F.", "Toss the broccoli with 1 tbsp oil and roast 10 minutes.", "Toss the shrimp with the rest of the oil and the spices. Add to the pan.", "Roast 6–8 more minutes until the shrimp is pink and opaque. Finish with lemon."],
  },
  {
    name: "Shrimp & Broccoli Lo Mein", emoji: "🍜", time: "25 min", serves: 4,
    tags: ["shrimp", "pasta", "carrots"],
    ingredients: ["8 oz lo mein noodles or spaghetti", "1/2 lb shrimp, peeled", "3 cups broccoli florets", "1 carrot, cut into matchsticks", "3 tbsp soy sauce", "1 tbsp oyster sauce", "1 tsp sesame oil", "1 tbsp oil"],
    steps: ["Cook the noodles and drain.", "Cook the shrimp in oil until pink and opaque. Set aside.", "Stir-fry the broccoli and carrot 4 minutes.", "Add the noodles, shrimp and sauces and toss well."],
  },
  {
    name: "Coconut Shrimp & Broccoli Curry", emoji: "🍛", time: "30 min", serves: 4,
    tags: ["shrimp", "rice", "carrots"],
    ingredients: ["1 lb shrimp, peeled", "1 onion, diced", "1 carrot, sliced", "3 cups broccoli florets", "2 tbsp curry paste or 1 tbsp curry powder", "1 can (13.5 oz) coconut milk", "Cooked rice", "Cilantro"],
    steps: ["Cook the onion and carrot in oil 5 minutes.", "Stir in curry paste 1 minute, then add the coconut milk.", "Add the broccoli and simmer 5 minutes.", "Add shrimp and simmer 3–4 minutes until pink and opaque.", "Serve over rice with cilantro."],
  },
  {
    name: "Cajun Shrimp & Broccoli Skillet", emoji: "🌶️", time: "20 min", serves: 4,
    tags: ["shrimp", "rice"],
    ingredients: ["1 lb shrimp, peeled", "3 cups broccoli florets", "1 bell pepper, sliced", "2 tsp Cajun seasoning", "2 tbsp butter", "2 cloves garlic", "Cooked rice"],
    steps: ["Toss the shrimp with Cajun seasoning.", "Cook broccoli and pepper in 1 tbsp butter for 4 minutes. Set aside.", "Melt the rest of the butter, add garlic and shrimp, and cook until pink and opaque.", "Add the veggies back, toss and serve over rice."],
  },
  {
    name: "Shrimp & Broccoli Ramen", emoji: "🍜", time: "20 min", serves: 2,
    tags: ["shrimp", "pasta", "eggs", "mushrooms"],
    ingredients: ["2 packs instant ramen (use 1 seasoning packet)", "1/4 lb shrimp, peeled", "1 cup broccoli florets", "1/2 cup sliced mushrooms", "2 eggs", "1 green onion", "Soy sauce, to taste"],
    steps: ["Boil the eggs for 7 minutes, then cool in cold water and peel.", "Bring 4 cups water to a boil. Add mushrooms and broccoli for 2 minutes.", "Add the noodles and shrimp and cook 3 minutes until the shrimp is pink and opaque.", "Stir in one seasoning packet and soy sauce. Top with halved eggs and green onion."],
  },

  /* ---------- EGGS, CHEESE & VEGGIE ---------- */
  {
    name: "Broccoli Cheddar Frittata", emoji: "🍳", time: "30 min", serves: 6,
    tags: ["eggs", "cheese"],
    ingredients: ["8 eggs", "1/3 cup milk", "2 cups chopped broccoli", "1 cup shredded cheddar", "1/2 onion, diced", "1 tbsp butter", "Salt and pepper"],
    steps: ["Heat the oven to 375°F.", "In an oven-safe skillet, cook the onion and broccoli in butter for 5 minutes.", "Whisk eggs, milk, salt and pepper and stir in most of the cheese.", "Pour over the veggies, top with the rest of the cheese and cook 2 minutes on the stove.", "Bake 12–15 minutes until the center is set."],
  },
  {
    name: "Broccoli Cheese Egg Muffins", emoji: "🧁", time: "30 min", serves: 12,
    tags: ["eggs", "cheese"],
    ingredients: ["10 eggs", "1 1/2 cups finely chopped broccoli", "1 cup shredded cheese", "1/4 cup milk", "Salt and pepper", "Cooking spray"],
    steps: ["Heat the oven to 350°F and spray a 12-cup muffin pan.", "Divide the broccoli and cheese among the cups.", "Whisk eggs, milk, salt and pepper and pour into the cups about 3/4 full.", "Bake 20–22 minutes until set in the middle. Great for grab-and-go breakfasts."],
  },
  {
    name: "Broccoli Cheddar Soup", emoji: "🥣", time: "40 min", serves: 6,
    tags: ["cheese", "carrots"],
    ingredients: ["3 tbsp butter", "1 onion, diced", "1/4 cup flour", "3 cups broth", "2 cups milk", "4 cups chopped broccoli", "1 carrot, shredded", "2 1/2 cups shredded sharp cheddar", "Salt and pepper"],
    steps: ["Melt butter and cook the onion 5 minutes.", "Stir in the flour for 1 minute, then slowly whisk in broth and milk.", "Add broccoli and carrot and simmer 15 minutes until tender.", "Turn the heat to low and stir in the cheese a handful at a time until melted.", "Season and serve. (Bread bowls optional but encouraged.)"],
  },
  {
    name: "Broccoli Mac and Cheese", emoji: "🧀", time: "25 min", serves: 6,
    tags: ["pasta", "cheese"],
    ingredients: ["12 oz elbow macaroni", "3 cups small broccoli florets", "3 tbsp butter", "3 tbsp flour", "2 1/2 cups milk", "3 cups shredded cheddar", "Salt and pepper"],
    steps: ["Cook the macaroni, adding broccoli for the last 3 minutes. Drain.", "Melt butter, stir in flour for 1 minute, then whisk in milk.", "Simmer until thickened, about 4 minutes.", "Stir in the cheese until smooth, then add the pasta and broccoli."],
  },
  {
    name: "Cheesy Broccoli Rice Casserole", emoji: "🍚", time: "45 min", serves: 6,
    tags: ["rice", "cheese"],
    ingredients: ["3 cups cooked rice", "4 cups chopped broccoli", "1 can (10.5 oz) cream of mushroom soup", "1/2 cup milk", "2 cups shredded cheddar", "1/2 onion, diced", "1/2 cup breadcrumbs"],
    steps: ["Heat the oven to 350°F.", "Steam the broccoli 3 minutes.", "Mix rice, broccoli, soup, milk, onion and 1 1/2 cups cheese.", "Spread in a baking dish and top with the rest of the cheese and breadcrumbs.", "Bake 25–30 minutes until bubbly."],
  },
  {
    name: "Broccoli Mushroom Quiche", emoji: "🥧", time: "1 hr", serves: 6,
    tags: ["eggs", "cheese", "mushrooms"],
    ingredients: ["1 pie crust", "5 eggs", "1 cup milk", "1 1/2 cups chopped broccoli", "1 cup sliced mushrooms", "1 cup shredded Swiss or cheddar", "Salt and pepper"],
    steps: ["Heat the oven to 375°F.", "Cook the mushrooms and broccoli in a little butter 5 minutes.", "Spread the veggies and cheese in the pie crust.", "Whisk eggs, milk, salt and pepper and pour over.", "Bake 35–40 minutes until the center is set. Cool 10 minutes before slicing."],
  },
  {
    name: "Crispy Parmesan Roasted Broccoli", emoji: "🥦", time: "25 min", serves: 4,
    tags: ["cheese"],
    ingredients: ["6 cups broccoli florets", "3 tbsp olive oil", "3 cloves garlic, minced", "1/2 cup grated Parmesan", "Salt and pepper", "Lemon wedges"],
    steps: ["Heat the oven to 425°F.", "Toss the broccoli with oil, garlic, salt and pepper on a sheet pan.", "Roast 15 minutes.", "Sprinkle with Parmesan and roast 5 more minutes until crispy and golden.", "Squeeze lemon on top. Warning: you will eat the whole pan."],
  },
  {
    name: "Broccoli Tots", emoji: "🟢", time: "35 min", serves: 4,
    tags: ["eggs", "cheese"],
    ingredients: ["3 cups broccoli, finely chopped", "1 egg", "1/2 cup shredded cheddar", "1/3 cup breadcrumbs", "1/4 onion, finely diced", "Salt and pepper"],
    steps: ["Heat the oven to 400°F and line a baking sheet.", "Steam the broccoli 2 minutes, cool, and squeeze out the water in a towel.", "Mix everything together.", "Shape into small tots and place on the sheet.", "Bake 18–22 minutes, flipping halfway, until golden. Dip in ketchup or ranch."],
  },
  {
    name: "Broccoli Carrot Fritters", emoji: "🥕", time: "25 min", serves: 4,
    tags: ["eggs", "carrots"],
    ingredients: ["2 cups finely chopped broccoli", "1 carrot, shredded", "2 eggs", "1/2 cup flour", "1/4 cup grated Parmesan (optional)", "1/2 tsp garlic powder", "Oil for the pan"],
    steps: ["Mix all the ingredients except the oil into a thick batter.", "Heat a thin layer of oil in a skillet over medium heat.", "Drop in spoonfuls of batter and flatten slightly.", "Cook 3 minutes per side until golden and cooked through.", "Serve with yogurt or sour cream for dipping."],
  },
  {
    name: "Creamy Broccoli Mushroom Pasta", emoji: "🍄", time: "25 min", serves: 4,
    tags: ["pasta", "mushrooms", "cheese"],
    ingredients: ["12 oz pasta", "3 cups broccoli florets", "8 oz mushrooms, sliced", "2 tbsp butter", "2 cloves garlic", "1 cup cream or milk", "3/4 cup grated Parmesan"],
    steps: ["Cook the pasta, adding broccoli for the last 3 minutes. Drain.", "Cook mushrooms in butter until browned, about 6 minutes. Add garlic.", "Pour in cream and simmer 2 minutes.", "Stir in Parmesan, then toss with the pasta and broccoli."],
  },
];
