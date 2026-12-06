// Rendang Sapi — one perfect Indonesian dish, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `RENDANG SAPI — beef slow-cooked in spiced coconut milk until dark, dry and caramelised. Serves 4. Prep 20 min, cook 3 hrs.
Beef chuck 800 g cubed. Coconut milk 800 ml. Paste: 8 shallots, 6 garlic, 5 red chillies, 3 cm ginger, galangal, turmeric, 2 lemongrass, 4 lime leaves, 1 tsp coriander, 1 tbsp tamarind, 1 tbsp palm sugar, 1 tbsp salt.
1. Blend paste with 100 ml milk until smooth. 2. Fry in a wok on medium, 5 min, until fragrant and oily. 3. Add beef and leaves, coat, pour in the rest of the milk. 4. Simmer on low 2.5 hrs, stirring every 15 min. 5. Once dark brown, stir 20 min nonstop until the meat is near-black, glossy, oil pooling at the edges. Rest 10 min, serve over rice.
Variations: 1 kg chicken thighs (45 min) or 400 g young jackfruit (1 hr) — same paste, same finish.
Tips: never rush the last 20 min; that makes the caramel colour. If milk splits, stir nonstop 2 min. Best day two; reheat gently.
Every bite: tender beef, smoky-sweet spice, slow chilli warmth that builds.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
