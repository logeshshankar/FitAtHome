import { Exercise } from '../../models/exercise.model';
import { EXERCISE_IMAGES } from './media.data';

const image = (id: string): string => EXERCISE_IMAGES[id] ?? EXERCISE_IMAGES['plank'];

export const EXERCISES: Exercise[] = [
  // -------------------------------------------------------------------------
  // Upper body
  // -------------------------------------------------------------------------
  {
    id: 'push-ups',
    name: 'Push-ups',
    category: 'Upper Body',
    difficulty: 'Beginner',
    image: image('push-ups'),
    summary:
      'The classic upper-body builder that trains your chest, shoulders, triceps and core in one controlled movement.',
    description:
      'A bodyweight staple that builds pressing strength and full-body tension. Done slowly and with a straight line from head to heels, push-ups deliver a serious workout with zero equipment.',
    targetMuscles: ['Chest', 'Triceps', 'Shoulders', 'Core'],
    equipment: ['None — just a mat'],
    durationSeconds: 40,
    sets: 3,
    reps: '8–12 reps',
    caloriesPerMinute: 7,
    startingPosition:
      'Start in a high plank with your hands slightly wider than shoulder-width, arms straight and your body in one line from head to heels.',
    instructions: [
      'Place your hands under your shoulders with fingers spread and look at a spot just ahead of your mat.',
      'Brace your core and squeeze your glutes so your hips stay level with your shoulders.',
      'Bend your elbows to lower your chest toward the floor, keeping elbows at roughly 45 degrees from your body.',
      'Stop when your chest is about a fist away from the floor.',
      'Press through your palms to return to the top, finishing with soft elbows rather than locking them.',
    ],
    postureTips: [
      'Keep a straight line from your ears to your heels.',
      'Screw your hands into the floor to stabilise the shoulders.',
      'Push the floor away rather than collapsing into your lower back.',
    ],
    breathing: [
      'Inhale as you lower your chest toward the floor.',
      'Exhale as you press back up to the start.',
    ],
    benefits: [
      'Builds upper-body pressing strength using only bodyweight.',
      'Trains the core to resist extension and protect the lower back.',
      'Improves shoulder stability and everyday pushing power.',
    ],
    commonMistakes: [
      'Letting the hips sag or pike up.',
      'Flaring the elbows straight out to the sides.',
      'Only lowering halfway and rushing the reps.',
    ],
    modifications: [
      'Drop to your knees while keeping a straight line from knees to head.',
      'Perform the movement against a wall to reduce the load.',
      'Elevate your hands on a sturdy step to make the press easier.',
    ],
    safety: [
      'Use a mat or folded towel if your wrists feel pressure.',
      'Stop if you feel sharp shoulder or wrist pain and try an easier variation.',
    ],
  },
  {
    id: 'wall-push-ups',
    name: 'Wall Push-ups',
    category: 'Upper Body',
    difficulty: 'Beginner',
    image: image('wall-push-ups'),
    summary:
      'A gentle introduction to push-ups that builds pressing strength while standing, making it ideal for beginners.',
    description:
      'Wall push-ups use a vertical surface to reduce the load on your upper body. They are a smart starting point if you are new to pressing movements or returning after a break.',
    targetMuscles: ['Chest', 'Triceps', 'Shoulders'],
    equipment: ['A clear wall'],
    durationSeconds: 40,
    sets: 3,
    reps: '10–15 reps',
    caloriesPerMinute: 4,
    startingPosition:
      'Stand an arm’s length from a wall with your palms flat at chest height, slightly wider than your shoulders.',
    instructions: [
      'Step back until your arms are almost straight and your body forms one line.',
      'Keep a soft bend in your knees and brace your core.',
      'Bend your elbows to bring your chest toward the wall, keeping elbows angled back.',
      'Pause when your chest is a few inches from the wall.',
      'Press firmly through your palms to return to the start.',
    ],
    postureTips: [
      'Keep your neck long and your gaze forward.',
      'Do not let your hips drift backward as you press.',
      'Keep your ribs stacked over your pelvis.',
    ],
    breathing: ['Inhale as you move toward the wall.', 'Exhale as you push away.'],
    benefits: [
      'Builds confidence and technique before floor push-ups.',
      'Strengthens chest, shoulders and triceps with low joint stress.',
      'Can be done anywhere with a solid wall.',
    ],
    commonMistakes: [
      'Standing too close to the wall, which shortens the range.',
      'Shrugging the shoulders toward the ears.',
      'Bending at the hips instead of the elbows.',
    ],
    modifications: [
      'Step closer to the wall for an easier range of motion.',
      'Place hands on a sturdy countertop for a slightly harder angle.',
    ],
    safety: [
      'Use a solid wall without loose fixtures or artwork.',
      'Keep movements slow and controlled to protect the wrists.',
    ],
  },
  {
    id: 'shoulder-taps',
    name: 'Shoulder Taps',
    category: 'Upper Body',
    difficulty: 'Intermediate',
    image: image('shoulder-taps'),
    summary:
      'A anti-rotation core drill disguised as an upper-body move — tap each shoulder without letting your hips rock.',
    description:
      'Shoulder taps challenge your stability in a high plank. Every time you lift a hand, your core has to stop your hips from twisting. Small, controlled reps beat fast ones.',
    targetMuscles: ['Core', 'Shoulders', 'Chest', 'Triceps'],
    equipment: ['Mat'],
    durationSeconds: 40,
    sets: 3,
    reps: '10–12 taps per side',
    caloriesPerMinute: 6,
    startingPosition:
      'Set up in a high plank with hands under shoulders, feet slightly wider than hip-width and body in one line.',
    instructions: [
      'Brace your core and press the floor away.',
      'Shift a little weight into your right hand and lift your left hand.',
      'Tap your right shoulder lightly, keeping hips square to the floor.',
      'Return the hand and repeat on the other side.',
      'Continue alternating at a steady, controlled pace.',
    ],
    postureTips: [
      'Widen your feet for more stability.',
      'Imagine balancing a glass of water on your lower back.',
      'Keep your neck neutral and your gaze between your hands.',
    ],
    breathing: [
      'Exhale as you lift and tap.',
      'Inhale as you return the hand to the floor.',
    ],
    benefits: [
      'Builds rotational core strength and shoulder stability.',
      'Improves coordination and body control.',
      'Transfers well to pressing and carrying movements.',
    ],
    commonMistakes: [
      'Rocking the hips side to side with each tap.',
      'Rushing the taps so the core switches off.',
      'Sagging into the lower back.',
    ],
    modifications: [
      'Perform on your knees with a straight line from knees to head.',
      'Tap the same shoulder twice before switching to reduce coordination demand.',
    ],
    safety: [
      'Keep your wrists stacked directly under your shoulders.',
      'Stop if you feel pressure in the lower back and reset your brace.',
    ],
  },
  {
    id: 'triceps-dips',
    name: 'Triceps Dips',
    category: 'Upper Body',
    difficulty: 'Intermediate',
    image: image('triceps-dips'),
    summary:
      'Sculpt the back of your arms using a sturdy chair and your own bodyweight.',
    description:
      'Triceps dips are a focused arm exercise. The setup matters: use a stable chair or bench and keep it against a wall so it cannot slide away from you.',
    targetMuscles: ['Triceps', 'Shoulders', 'Chest'],
    equipment: ['Sturdy chair or bench'],
    durationSeconds: 40,
    sets: 3,
    reps: '8–10 reps',
    caloriesPerMinute: 6,
    startingPosition:
      'Sit on the edge of a sturdy chair, hands beside your hips gripping the edge, then lift your hips forward off the seat.',
    instructions: [
      'Walk your feet forward until your hips clear the chair and your arms support your weight.',
      'Keep your chest lifted and shoulders pulled down away from your ears.',
      'Bend your elbows straight back to lower your hips a few inches.',
      'Stop when your elbows reach about 90 degrees.',
      'Press through your palms to straighten your arms and lift back up.',
    ],
    postureTips: [
      'Keep your back close to the chair.',
      'Let the elbows travel backward, not outward.',
      'Keep ribs down and core engaged.',
    ],
    breathing: ['Inhale as you lower.', 'Exhale as you press back up.'],
    benefits: [
      'Strengthens triceps, which support pushing and lifting.',
      'Builds shoulder stability with a controlled range.',
      'Requires minimal space and one piece of furniture.',
    ],
    commonMistakes: [
      'Using a chair that can slide or tip.',
      'Letting the shoulders shrug up toward the ears.',
      'Dropping too low and straining the front of the shoulder.',
    ],
    modifications: [
      'Keep your feet closer to the chair to reduce the load.',
      'Bend your knees and keep more weight on your feet.',
      'Skip the dip and practise seated triceps presses instead.',
    ],
    safety: [
      'Place the chair against a wall and check it is stable.',
      'Do not lower past a comfortable 90-degree elbow angle.',
    ],
  },
  {
    id: 'arm-circles',
    name: 'Arm Circles',
    category: 'Upper Body',
    difficulty: 'Beginner',
    image: image('arm-circles'),
    summary:
      'A simple shoulder warm-up and endurance move that gets the upper body moving without any equipment.',
    description:
      'Arm circles are deceptively simple. Keep the movements small and controlled at first, then gradually increase the size. They are ideal before pressing work or as a desk-break reset.',
    targetMuscles: ['Shoulders', 'Upper Back', 'Arms'],
    equipment: ['None'],
    durationSeconds: 30,
    sets: 2,
    reps: '15 circles each direction',
    caloriesPerMinute: 3.5,
    startingPosition:
      'Stand tall with feet hip-width apart and arms extended out to the sides at shoulder height.',
    instructions: [
      'Reach your fingertips long and soften your elbows.',
      'Make small forward circles for 10 repetitions.',
      'Gradually make the circles larger while keeping your ribs down.',
      'Reverse direction and repeat for the same number of reps.',
      'Finish by shaking the arms out gently.',
    ],
    postureTips: [
      'Keep your shoulders away from your ears.',
      'Stand tall and avoid leaning backward.',
      'Move from the shoulder joint, not the wrists.',
    ],
    breathing: ['Breathe steadily throughout.', 'Exhale slowly as the circles get larger.'],
    benefits: [
      'Warms up the shoulder joints before training.',
      'Improves shoulder endurance and mobility.',
      'Breaks up long periods of sitting.',
    ],
    commonMistakes: [
      'Shrugging the shoulders during the circles.',
      'Arching the lower back to force a bigger range.',
      'Holding the breath.',
    ],
    modifications: [
      'Keep the arms lower than shoulder height for a gentler option.',
      'Circle one arm at a time if the movement feels rushed.',
    ],
    safety: [
      'Keep the circles pain-free and gradually build range.',
      'Stop if you feel pinching in the shoulder.',
    ],
  },

  // -------------------------------------------------------------------------
  // Lower body
  // -------------------------------------------------------------------------
  {
    id: 'squats',
    name: 'Squats',
    category: 'Lower Body',
    difficulty: 'Beginner',
    image: image('squats'),
    summary:
      'The foundational lower-body movement for stronger legs, glutes and a more stable core.',
    description:
      'Squats train the biggest muscles in your body. With feet planted and chest tall, sit your hips back and down as if reaching for a chair, then drive back up through your whole foot.',
    targetMuscles: ['Quadriceps', 'Glutes', 'Hamstrings', 'Core'],
    equipment: ['None'],
    durationSeconds: 45,
    sets: 3,
    reps: '12–15 reps',
    caloriesPerMinute: 7.5,
    startingPosition:
      'Stand with feet shoulder-width apart, toes turned out slightly and arms relaxed or clasped at your chest.',
    instructions: [
      'Brace your core and keep your chest lifted.',
      'Push your hips back as if sitting into a chair, then bend your knees.',
      'Lower until your thighs are roughly parallel to the floor, or as far as feels controlled.',
      'Keep your knees tracking in line with your toes.',
      'Drive through your whole foot to stand back up and squeeze your glutes at the top.',
    ],
    postureTips: [
      'Keep the weight spread across the whole foot.',
      'Let your knees travel forward without collapsing inward.',
      'Keep your spine long and your gaze forward.',
    ],
    breathing: ['Inhale as you lower into the squat.', 'Exhale as you stand up.'],
    benefits: [
      'Builds strength in the legs and glutes.',
      'Improves hip mobility and balance.',
      'Trains the core to stabilise under load.',
    ],
    commonMistakes: [
      'Letting the knees cave inward.',
      'Rounding the lower back at the bottom.',
      'Lifting the heels off the floor.',
    ],
    modifications: [
      'Squat to a chair or bench and tap lightly before standing.',
      'Hold a doorframe for balance and reduce the depth.',
      'Try a wider stance if your hips feel tight.',
    ],
    safety: [
      'Only go as deep as you can keep your back neutral.',
      'If your knees complain, reduce the range and check your foot position.',
    ],
  },
  {
    id: 'lunges',
    name: 'Lunges',
    category: 'Lower Body',
    difficulty: 'Intermediate',
    image: image('lunges'),
    summary:
      'A single-leg strength builder that reveals and fixes imbalances while training your glutes and thighs.',
    description:
      'Lunges train each leg independently and demand balance. Step forward, lower under control, then push through the front foot to return. Keep the movement smooth rather than bouncing.',
    targetMuscles: ['Quadriceps', 'Glutes', 'Hamstrings', 'Calves'],
    equipment: ['None'],
    durationSeconds: 45,
    sets: 3,
    reps: '10 reps per leg',
    caloriesPerMinute: 7,
    startingPosition:
      'Stand tall with feet hip-width apart and hands on your hips or clasped at your chest.',
    instructions: [
      'Take a comfortable step forward with your right foot.',
      'Bend both knees to lower your body straight down.',
      'Stop when both knees are close to 90 degrees and your back knee hovers above the floor.',
      'Keep your front knee stacked over your ankle and your torso upright.',
      'Push through the front foot to return to standing, then repeat on the other side.',
    ],
    postureTips: [
      'Keep your hips square to the front.',
      'Take a longer step if your front knee travels too far forward.',
      'Keep your chest tall and core braced.',
    ],
    breathing: ['Inhale as you step and lower.', 'Exhale as you push back to standing.'],
    benefits: [
      'Strengthens legs and glutes one side at a time.',
      'Improves balance, coordination and hip stability.',
      'Builds everyday strength for walking and climbing stairs.',
    ],
    commonMistakes: [
      'Letting the front knee collapse inward.',
      'Leaning the torso too far forward.',
      'Taking a step that is too short.',
    ],
    modifications: [
      'Hold a wall or chair for balance.',
      'Do a reverse lunge stepping backward for less knee stress.',
      'Reduce the depth and stay in a smaller range.',
    ],
    safety: [
      'Keep the movement controlled and avoid bouncing.',
      'Use support if balance is a challenge.',
    ],
  },
  {
    id: 'glute-bridges',
    name: 'Glute Bridges',
    category: 'Lower Body',
    difficulty: 'Beginner',
    image: image('glute-bridges'),
    summary:
      'Wake up your glutes and support your lower back with this gentle floor-based strength move.',
    description:
      'Glute bridges are a lower-body essential, especially if you sit for long periods. The goal is to lift with your glutes rather than arching your lower back.',
    targetMuscles: ['Glutes', 'Hamstrings', 'Core'],
    equipment: ['Mat'],
    durationSeconds: 40,
    sets: 3,
    reps: '12–15 reps',
    caloriesPerMinute: 5,
    startingPosition:
      'Lie on your back with knees bent, feet flat and hip-width apart, arms relaxed at your sides.',
    instructions: [
      'Press your feet into the floor and tuck your ribs down slightly.',
      'Squeeze your glutes to lift your hips until your body forms a line from knees to shoulders.',
      'Pause for a second at the top without arching your lower back.',
      'Lower your hips slowly until they hover just above the floor.',
      'Repeat, keeping the movement smooth and glute-led.',
    ],
    postureTips: [
      'Keep the ribs stacked over the pelvis at the top.',
      'Push through your heels rather than your toes.',
      'Think about lifting the hips, not the chest.',
    ],
    breathing: ['Exhale as you lift your hips.', 'Inhale as you lower.'],
    benefits: [
      'Activates and strengthens the glutes.',
      'Supports lower-back comfort and hip stability.',
      'Easy to scale for every fitness level.',
    ],
    commonMistakes: [
      'Arching the lower back to lift higher.',
      'Pushing through the toes and feeling it in the calves.',
      'Rushing the lowering phase.',
    ],
    modifications: [
      'Keep the range small and focus on the glute squeeze.',
      'Place a small pillow between your knees and squeeze gently.',
    ],
    safety: [
      'Stop if you feel lower-back discomfort and reduce the height.',
      'Keep your chin slightly tucked and neck relaxed.',
    ],
  },
  {
    id: 'calf-raises',
    name: 'Calf Raises',
    category: 'Lower Body',
    difficulty: 'Beginner',
    image: image('calf-raises'),
    summary:
      'A simple standing exercise for stronger calves, ankles and lower-leg endurance.',
    description:
      'Calf raises can be done anywhere and are a great addition to any lower-body session. Slow tempo and a full pause at the top make a light movement surprisingly challenging.',
    targetMuscles: ['Calves', 'Ankles', 'Feet'],
    equipment: ['None, optional wall for balance'],
    durationSeconds: 35,
    sets: 3,
    reps: '15–20 reps',
    caloriesPerMinute: 4,
    startingPosition:
      'Stand tall with feet hip-width apart, fingertips lightly on a wall or chair for balance.',
    instructions: [
      'Press through the balls of your feet to lift your heels as high as comfortable.',
      'Pause at the top and squeeze your calves.',
      'Lower your heels slowly until they touch the floor.',
      'Keep your knees soft and your body tall.',
      'Repeat at a controlled pace.',
    ],
    postureTips: [
      'Keep the weight over the big and second toes.',
      'Avoid rolling the ankles outward.',
      'Stay tall instead of leaning into the wall.',
    ],
    breathing: ['Exhale as you rise.', 'Inhale as you lower.'],
    benefits: [
      'Strengthens calves and improves ankle stability.',
      'Supports balance and walking endurance.',
      'Can be done while waiting for the kettle to boil.',
    ],
    commonMistakes: [
      'Bouncing quickly without a full range.',
      'Leaning heavily on the wall.',
      'Letting the ankles roll outward.',
    ],
    modifications: [
      'Stay seated and press through the floor for a seated calf raise.',
      'Reduce the range if your calves feel tight.',
    ],
    safety: [
      'Stand near a wall for balance if needed.',
      'Wear supportive footwear if you have foot or ankle concerns.',
    ],
  },
  {
    id: 'wall-sit',
    name: 'Wall Sit',
    category: 'Lower Body',
    difficulty: 'Beginner',
    image: image('wall-sit'),
    summary:
      'An isometric leg burner that builds endurance in the thighs and glutes without moving an inch.',
    description:
      'The wall sit looks simple and feels hard. Hold a seated position against a wall with your thighs parallel to the floor, breathing steadily while your legs do the work.',
    targetMuscles: ['Quadriceps', 'Glutes', 'Calves', 'Core'],
    equipment: ['A flat wall'],
    durationSeconds: 45,
    sets: 3,
    reps: 'Hold 30–45 seconds',
    caloriesPerMinute: 6,
    startingPosition:
      'Stand with your back against a flat wall and walk your feet about two steps forward.',
    instructions: [
      'Slide your back down the wall until your thighs are parallel to the floor.',
      'Keep your knees above your ankles, no further forward than your toes.',
      'Plant your whole foot and press your back into the wall.',
      'Hold the position while breathing steadily.',
      'Slide back up slowly when the time is up.',
    ],
    postureTips: [
      'Keep the lower back gently connected to the wall.',
      'Avoid resting your hands on your knees.',
      'Keep your chin level and shoulders relaxed.',
    ],
    breathing: ['Breathe in through your nose and out through your mouth.', 'Keep the breath steady.'],
    benefits: [
      'Builds leg endurance with zero impact.',
      'Strengthens the quads and glutes isometrically.',
      'Easy to fit into short breaks during the day.',
    ],
    commonMistakes: [
      'Letting the knees drift far past the toes.',
      'Holding the breath.',
      'Sliding too low and straining the knees.',
    ],
    modifications: [
      'Hold a higher position with a less deep knee bend.',
      'Shorten the hold to 15–20 seconds and build up.',
    ],
    safety: [
      'Choose a height that keeps your knees comfortable.',
      'Stand up slowly to avoid dizziness.',
    ],
  },

  // -------------------------------------------------------------------------
  // Core
  // -------------------------------------------------------------------------
  {
    id: 'plank',
    name: 'Plank',
    category: 'Core',
    difficulty: 'Beginner',
    image: image('plank'),
    summary:
      'The signature isometric hold that teaches your whole body to work as one strong, stable unit.',
    description:
      'The plank is the anchor of core training. Instead of crunching, you resist gravity, teaching your deep core, shoulders and glutes to hold a strong line. Quality beats duration every time.',
    targetMuscles: ['Core', 'Abdominals', 'Shoulders', 'Glutes'],
    equipment: ['Mat'],
    durationSeconds: 30,
    sets: 3,
    reps: 'Hold 20–40 seconds',
    caloriesPerMinute: 4.5,
    startingPosition:
      'Set up on your forearms with elbows under shoulders, legs extended behind you and toes tucked.',
    instructions: [
      'Press your forearms into the mat and draw your shoulder blades down your back.',
      'Brace your core as if preparing for a gentle punch.',
      'Squeeze your glutes and extend your legs long.',
      'Keep your head in line with your spine and look at the mat.',
      'Breathe steadily and hold for the target time.',
    ],
    postureTips: [
      'Keep a straight line from ears to heels.',
      'Push the floor away to avoid sinking into the shoulders.',
      'Tuck your pelvis slightly to keep the lower back supported.',
    ],
    breathing: [
      'Inhale through your nose for a count of three.',
      'Exhale slowly for a count of four and keep your ribs down.',
    ],
    benefits: [
      'Builds deep core strength and spinal stability.',
      'Improves posture and full-body tension.',
      'Requires no equipment and very little space.',
    ],
    commonMistakes: [
      'Hips sagging or piking upward.',
      'Holding the breath.',
      'Letting the shoulders creep up to the ears.',
    ],
    modifications: [
      'Hold on your knees instead of your toes.',
      'Perform the plank with your hands on a bench.',
      'Reduce the hold time and add a 10-second rest between rounds.',
    ],
    safety: [
      'Stop when your form starts to break rather than pushing through.',
      'Ease into the position if you have wrist or shoulder sensitivity.',
    ],
  },
  {
    id: 'side-plank',
    name: 'Side Plank',
    category: 'Core',
    difficulty: 'Intermediate',
    image: image('side-plank'),
    summary:
      'Train the obliques and hip stabilisers with a sideways hold that builds a stronger, more balanced core.',
    description:
      'Side planks target the muscles that resist side bending. Keep the hips lifted and the body long; a shorter, cleaner hold is better than a long sag.',
    targetMuscles: ['Obliques', 'Core', 'Glutes', 'Shoulders'],
    equipment: ['Mat'],
    durationSeconds: 30,
    sets: 2,
    reps: 'Hold 20–30 seconds per side',
    caloriesPerMinute: 4.5,
    startingPosition:
      'Lie on your side with your forearm under your shoulder, legs stacked and hips lifted off the mat.',
    instructions: [
      'Align your elbow under your shoulder and press the forearm into the mat.',
      'Stack your feet or stagger them for balance.',
      'Lift your hips until your body forms a straight line.',
      'Reach your top arm toward the ceiling and keep your chest open.',
      'Hold, breathe, then lower and switch sides.',
    ],
    postureTips: [
      'Keep the bottom shoulder stable, not shrugged.',
      'Do not let the hips roll forward or backward.',
      'Keep the neck long and the gaze forward.',
    ],
    breathing: ['Breathe steadily through the hold.', 'Exhale as you lift the hips.'],
    benefits: [
      'Strengthens the obliques and lateral core.',
      'Improves hip stability and balance.',
      'Complements front planks for a well-rounded core.',
    ],
    commonMistakes: [
      'Letting the hips drop toward the floor.',
      'Rolling the chest toward the mat.',
      'Stacking the elbow too far ahead of the shoulder.',
    ],
    modifications: [
      'Bend the bottom knee and rest it on the mat.',
      'Perform the hold with your back against a wall for feedback.',
      'Shorten the hold to 10 seconds and repeat.',
    ],
    safety: [
      'Use a mat to cushion the elbow.',
      'Stop if the bottom shoulder feels unstable.',
    ],
  },
  {
    id: 'bicycle-crunches',
    name: 'Bicycle Crunches',
    category: 'Core',
    difficulty: 'Intermediate',
    image: image('bicycle-crunches'),
    summary:
      'A slow, controlled crunch variation that works the abs and obliques through rotation.',
    description:
      'Bicycle crunches get a bad reputation when rushed. Move slowly, reach the opposite shoulder toward the opposite knee, and keep your lower back gently connected to the mat.',
    targetMuscles: ['Abdominals', 'Obliques', 'Hip Flexors'],
    equipment: ['Mat'],
    durationSeconds: 40,
    sets: 3,
    reps: '12 reps per side',
    caloriesPerMinute: 6,
    startingPosition:
      'Lie on your back with knees bent to 90 degrees, hands lightly behind your head and shoulders lifted.',
    instructions: [
      'Keep your lower back gently connected to the mat.',
      'Rotate your torso to bring your right elbow toward your left knee.',
      'At the same time, extend your right leg long without touching the floor.',
      'Return through the centre and switch sides.',
      'Move slowly enough that you can breathe and stay in control.',
    ],
    postureTips: [
      'Support your head with your fingertips, not by pulling the neck.',
      'Rotate from your ribcage, not just your elbows.',
      'Keep the movement small and deliberate.',
    ],
    breathing: ['Exhale as you rotate toward the knee.', 'Inhale as you return to centre.'],
    benefits: [
      'Strengthens the abs and obliques through rotation.',
      'Improves core control and coordination.',
      'Trains the deep core alongside the superficial abs.',
    ],
    commonMistakes: [
      'Pulling on the neck with the hands.',
      'Racing through reps with no rotation.',
      'Letting the lower back arch off the floor.',
    ],
    modifications: [
      'Keep both feet on the floor and rotate the upper body only.',
      'Slow the tempo and reduce the number of reps.',
    ],
    safety: [
      'Keep the neck relaxed and stop if it feels strained.',
      'Avoid pulling your head forward with your hands.',
    ],
  },
  {
    id: 'leg-raises',
    name: 'Leg Raises',
    category: 'Core',
    difficulty: 'Intermediate',
    image: image('leg-raises'),
    summary:
      'A lower-ab focused movement that builds control through the hips and deep core.',
    description:
      'Leg raises demand core control as your legs move away from the floor. Keep the lower back supported by pressing it gently into the mat and lowering only as far as you can control.',
    targetMuscles: ['Lower Abs', 'Core', 'Hip Flexors'],
    equipment: ['Mat'],
    durationSeconds: 40,
    sets: 3,
    reps: '10–12 reps',
    caloriesPerMinute: 6,
    startingPosition:
      'Lie on your back with legs extended and hands beside your hips or under your lower back for support.',
    instructions: [
      'Press your lower back gently into the mat and brace your core.',
      'Lift both legs toward the ceiling until they are roughly vertical.',
      'Lower your legs slowly, stopping before your lower back lifts.',
      'Pause at the bottom, then lift again with control.',
      'Keep your neck and shoulders relaxed throughout.',
    ],
    postureTips: [
      'Keep the ribs down and the lower back supported.',
      'Move from the hips with straight or softly bent knees.',
      'Do not use momentum to swing the legs.',
    ],
    breathing: ['Exhale as you lift the legs.', 'Inhale as you lower them slowly.'],
    benefits: [
      'Strengthens the lower abdominals and hip flexors.',
      'Improves core control and spinal stability.',
      'Builds transferable strength for lifting and running.',
    ],
    commonMistakes: [
      'Letting the lower back arch as the legs lower.',
      'Dropping the legs too fast.',
      'Using the arms to push the hips up.',
    ],
    modifications: [
      'Bend the knees and perform a tabletop leg raise.',
      'Lower one leg at a time, alternating sides.',
      'Keep a smaller range and focus on the lower-back connection.',
    ],
    safety: [
      'Only lower as far as you can keep the lower back supported.',
      'Place your hands under your hips if you feel discomfort.',
    ],
  },
  {
    id: 'mountain-climbers',
    name: 'Mountain Climbers',
    category: 'Core',
    difficulty: 'Intermediate',
    image: image('mountain-climbers'),
    summary:
      'A fast-paced plank variation that raises the heart rate while challenging core stability.',
    description:
      'Mountain climbers combine a high plank with alternating knee drives. Keep the hips low and the shoulders stacked; speed comes second to control.',
    targetMuscles: ['Core', 'Shoulders', 'Hip Flexors', 'Quadriceps'],
    equipment: ['Mat'],
    durationSeconds: 35,
    sets: 3,
    reps: '20–30 seconds',
    caloriesPerMinute: 9,
    startingPosition:
      'Start in a high plank with hands under shoulders, body in one long line and core braced.',
    instructions: [
      'Drive your right knee toward your chest without lifting the hips.',
      'Return the foot and immediately drive the left knee forward.',
      'Keep the shoulders stacked over the hands.',
      'Continue alternating at a pace you can control.',
      'Slow down or stop when the hips start bouncing.',
    ],
    postureTips: [
      'Keep the hips level with the shoulders.',
      'Press the floor away and keep the neck long.',
      'Land softly through the balls of your feet.',
    ],
    breathing: ['Breathe rhythmically with each knee drive.', 'Avoid holding your breath.'],
    benefits: [
      'Combines cardiovascular work with core stability.',
      'Builds shoulder endurance and hip mobility.',
      'Delivers a big calorie burn in a short time.',
    ],
    commonMistakes: [
      'Letting the hips bounce up and down.',
      'Shoulders drifting behind the hands.',
      'Going so fast that the core disengages.',
    ],
    modifications: [
      'Slow the pace and tap one foot forward at a time.',
      'Perform the movement with hands on a sturdy bench.',
    ],
    safety: [
      'Keep the wrists stacked and use a mat for comfort.',
      'Reduce speed if you feel your lower back working too hard.',
    ],
  },

  // -------------------------------------------------------------------------
  // Full body
  // -------------------------------------------------------------------------
  {
    id: 'jumping-jacks',
    name: 'Jumping Jacks',
    category: 'Full Body',
    difficulty: 'Beginner',
    image: image('jumping-jacks'),
    summary:
      'A classic full-body warm-up that lifts the heart rate and gets every joint moving.',
    description:
      'Jumping jacks are simple, effective and surprisingly good cardio. Keep the landings soft and find a rhythm you can sustain for the full interval.',
    targetMuscles: ['Calves', 'Shoulders', 'Hip Flexors', 'Core'],
    equipment: ['None'],
    durationSeconds: 40,
    sets: 3,
    reps: '30–40 seconds',
    caloriesPerMinute: 8,
    startingPosition:
      'Stand tall with feet together and arms relaxed by your sides.',
    instructions: [
      'Jump your feet out wide while sweeping your arms overhead.',
      'Land softly with knees slightly bent.',
      'Jump the feet back together as your arms return to your sides.',
      'Keep a steady rhythm and stay light on your feet.',
      'Continue for the target time.',
    ],
    postureTips: [
      'Land through the whole foot with soft knees.',
      'Keep the core gently braced.',
      'Stay tall instead of leaning forward.',
    ],
    breathing: ['Breathe rhythmically throughout.', 'Exhale as the arms sweep up.'],
    benefits: [
      'Raises the heart rate quickly.',
      'Warms up the shoulders, hips and calves.',
      'Improves coordination and rhythm.',
    ],
    commonMistakes: [
      'Landing heavily on the heels.',
      'Shrugging the shoulders as the arms lift.',
      'Holding the breath while moving fast.',
    ],
    modifications: [
      'Step one foot out at a time instead of jumping.',
      'Sweep the arms overhead while keeping the feet still.',
    ],
    safety: [
      'Use a clear space and a non-slip surface.',
      'Choose the low-impact version if you have knee or ankle sensitivity.',
    ],
  },
  {
    id: 'burpees',
    name: 'Burpees',
    category: 'Full Body',
    difficulty: 'Advanced',
    image: image('burpees'),
    summary:
      'The ultimate full-body conditioning move — squat, plank, press and jump in one powerful sequence.',
    description:
      'Burpees combine strength and cardio in a single movement. Break the sequence into clear steps and keep the pace manageable; smooth beats frantic.',
    targetMuscles: ['Full Body', 'Chest', 'Legs', 'Core', 'Shoulders'],
    equipment: ['Mat'],
    durationSeconds: 40,
    sets: 3,
    reps: '6–10 reps',
    caloriesPerMinute: 11,
    startingPosition:
      'Stand with feet hip-width apart and arms by your sides.',
    instructions: [
      'Squat down and place your hands on the floor just in front of your feet.',
      'Jump or step your feet back into a high plank.',
      'Optionally lower into a push-up, then press back up.',
      'Jump or step your feet back toward your hands.',
      'Stand up and finish with a small jump, reaching overhead.',
    ],
    postureTips: [
      'Keep the core braced in the plank.',
      'Land softly with bent knees.',
      'Move at a pace that keeps your form clean.',
    ],
    breathing: [
      'Inhale as you step back into the plank.',
      'Exhale as you stand and jump.',
    ],
    benefits: [
      'Trains strength and cardio at the same time.',
      'Builds explosive power and endurance.',
      'Requires no equipment and very little space.',
    ],
    commonMistakes: [
      'Letting the hips sag in the plank.',
      'Landing hard from the jump.',
      'Rounding the back as the hands reach the floor.',
    ],
    modifications: [
      'Step back and forward instead of jumping.',
      'Remove the push-up and the jump at the top.',
      'Perform the sequence with hands on a bench.',
    ],
    safety: [
      'Use a mat and keep the landing soft.',
      'Choose step-back burpees if jumping bothers your joints.',
    ],
  },
  {
    id: 'high-knees',
    name: 'High Knees',
    category: 'Full Body',
    difficulty: 'Beginner',
    image: image('high-knees'),
    summary:
      'A running-in-place drill that spikes the heart rate and strengthens the hips and core.',
    description:
      'High knees are a staple of warm-ups and HIIT sessions. Drive the knees to hip height, pump the arms and land lightly. Keep the torso tall instead of leaning back.',
    targetMuscles: ['Hip Flexors', 'Quadriceps', 'Calves', 'Core'],
    equipment: ['None'],
    durationSeconds: 35,
    sets: 3,
    reps: '20–30 seconds',
    caloriesPerMinute: 9,
    startingPosition:
      'Stand tall with feet hip-width apart and elbows bent at 90 degrees.',
    instructions: [
      'Drive your right knee toward hip height.',
      'Switch quickly to the left knee as your arms pump naturally.',
      'Stay on the balls of your feet and land softly.',
      'Keep your chest tall and core braced.',
      'Continue for the target time at a controlled pace.',
    ],
    postureTips: [
      'Keep your torso upright, not leaning back.',
      'Aim for height before speed.',
      'Relax the shoulders and pump the arms.',
    ],
    breathing: ['Breathe rhythmically with your steps.', 'Keep the breath steady and controlled.'],
    benefits: [
      'Raises the heart rate quickly.',
      'Strengthens hip flexors and improves running mechanics.',
      'Trains coordination and core stability.',
    ],
    commonMistakes: [
      'Leaning backward to lift the knees.',
      'Stomping heavily on the floor.',
      'Letting the arms hang still.',
    ],
    modifications: [
      'March in place with high knees instead of running.',
      'Slow the pace and lift one knee at a time.',
    ],
    safety: [
      'Wear supportive shoes if you are on a hard floor.',
      'Keep landings quiet and light.',
    ],
  },
  {
    id: 'inchworms',
    name: 'Inchworms',
    category: 'Full Body',
    difficulty: 'Beginner',
    image: image('inchworms'),
    summary:
      'A moving plank that stretches the hamstrings while strengthening the shoulders and core.',
    description:
      'Inchworms take you from standing to a plank and back with control. Walk the hands out slowly and keep the hips high as you return to standing.',
    targetMuscles: ['Hamstrings', 'Shoulders', 'Core', 'Chest'],
    equipment: ['Mat'],
    durationSeconds: 40,
    sets: 2,
    reps: '6–8 reps',
    caloriesPerMinute: 6,
    startingPosition:
      'Stand tall with feet hip-width apart and soft knees.',
    instructions: [
      'Hinge at the hips and place your hands on the floor.',
      'Walk your hands forward until you reach a high plank.',
      'Pause and brace your core, keeping the hips level.',
      'Walk your hands back toward your feet.',
      'Roll up to standing one vertebra at a time.',
    ],
    postureTips: [
      'Bend the knees as much as needed to reach the floor.',
      'Keep the core braced as you walk out.',
      'Move slowly and keep the shoulders stable.',
    ],
    breathing: ['Inhale as you walk the hands out.', 'Exhale as you walk them back.'],
    benefits: [
      'Combines shoulder stability with hamstring flexibility.',
      'Builds full-body coordination and control.',
      'A great low-impact warm-up or recovery movement.',
    ],
    commonMistakes: [
      'Letting the hips sag in the plank.',
      'Rushing the walk-out and losing control.',
      'Keeping the knees locked when reaching down.',
    ],
    modifications: [
      'Walk the hands to your knees instead of a full plank.',
      'Perform the movement with hands on a bench.',
    ],
    safety: [
      'Keep a soft bend in the knees.',
      'Move within a comfortable range for your hamstrings.',
    ],
  },
  {
    id: 'bear-crawls',
    name: 'Bear Crawls',
    category: 'Full Body',
    difficulty: 'Intermediate',
    image: image('bear-crawls'),
    summary:
      'A low crawl that builds shoulder strength, core control and coordination with every step.',
    description:
      'Bear crawls keep the knees hovering just off the floor while you move opposite hand and foot together. They are harder than they look and brilliant for full-body stability.',
    targetMuscles: ['Shoulders', 'Core', 'Quadriceps', 'Glutes'],
    equipment: ['Mat or clear floor space'],
    durationSeconds: 30,
    sets: 3,
    reps: '20–30 seconds',
    caloriesPerMinute: 8,
    startingPosition:
      'Start on hands and knees, then lift the knees a few inches off the floor, keeping the back flat.',
    instructions: [
      'Keep your back flat and hips level.',
      'Move your right hand and left foot forward a few inches.',
      'Follow with your left hand and right foot.',
      'Take small steps while keeping the knees hovering.',
      'Continue for the target time, then rest.',
    ],
    postureTips: [
      'Keep the hips low and level.',
      'Press the floor away with long arms.',
      'Take shorter steps for more control.',
    ],
    breathing: ['Breathe steadily as you crawl.', 'Exhale on each step forward.'],
    benefits: [
      'Builds shoulder and core stability.',
      'Improves coordination and body awareness.',
      'Trains the quads and glutes isometrically.',
    ],
    commonMistakes: [
      'Letting the hips rock side to side.',
      'Standing the knees up too high.',
      'Rushing and losing the flat back.',
    ],
    modifications: [
      'Crawl in place instead of moving forward.',
      'Keep the knees on the floor and focus on the arm reach.',
    ],
    safety: [
      'Clear the area of obstacles before you start.',
      'Keep the wrists comfortable and use a mat.',
    ],
  },

  // -------------------------------------------------------------------------
  // Yoga & stretching
  // -------------------------------------------------------------------------
  {
    id: 'childs-pose',
    name: "Child's Pose",
    category: 'Yoga & Stretching',
    difficulty: 'Beginner',
    image: image('childs-pose'),
    summary:
      'A restful forward fold that releases the back, hips and shoulders — perfect for winding down.',
    description:
      "Child's pose is a gentle reset for the whole body. Knees can be as wide as comfortable, and the forehead rests on the mat or a cushion. Breathe slowly and let the back soften.",
    targetMuscles: ['Lower Back', 'Hips', 'Shoulders', 'Spine'],
    equipment: ['Mat, optional cushion'],
    durationSeconds: 45,
    sets: 2,
    reps: 'Hold 30–60 seconds',
    caloriesPerMinute: 2,
    startingPosition:
      'Kneel on the mat with your big toes together and knees apart, then sit your hips back toward your heels.',
    instructions: [
      'Walk your hands forward and lower your chest toward the floor.',
      'Rest your forehead on the mat or a cushion.',
      'Reach your arms forward with palms down, or rest them alongside your body.',
      'Let your hips sink back and your lower back broaden.',
      'Breathe slowly and hold for the target time.',
    ],
    postureTips: [
      'Widen the knees if the hips feel tight.',
      'Keep the neck and jaw relaxed.',
      'Let the breath expand into your back.',
    ],
    breathing: [
      'Inhale into your lower back for a count of four.',
      'Exhale slowly for a count of six.',
    ],
    benefits: [
      'Gently stretches the back, hips and shoulders.',
      'Calms the nervous system and encourages slow breathing.',
      'A useful rest position between harder poses.',
    ],
    commonMistakes: [
      'Forcing the hips down when they feel restricted.',
      'Holding tension in the shoulders and neck.',
      'Breathing shallowly.',
    ],
    modifications: [
      'Place a cushion under the hips or forehead.',
      'Keep the arms by your sides if reaching forward is uncomfortable.',
    ],
    safety: [
      'Use padding under the knees if they are sensitive.',
      'Come out slowly if you feel lightheaded.',
    ],
  },
  {
    id: 'cobra-pose',
    name: 'Cobra Pose',
    category: 'Yoga & Stretching',
    difficulty: 'Beginner',
    image: image('cobra-pose'),
    summary:
      'A gentle backbend that opens the chest, strengthens the spine and counteracts desk posture.',
    description:
      'Cobra pose strengthens the back body and opens the front. Keep the elbows soft and lift only as high as feels comfortable; the goal is length, not height.',
    targetMuscles: ['Spine', 'Chest', 'Shoulders', 'Glutes'],
    equipment: ['Mat'],
    durationSeconds: 35,
    sets: 2,
    reps: 'Hold 20–30 seconds',
    caloriesPerMinute: 2.5,
    startingPosition:
      'Lie face down with legs extended, tops of the feet on the mat and hands under your shoulders.',
    instructions: [
      'Press your pelvis and thighs gently into the mat.',
      'Draw your elbows back and in toward your ribs.',
      'Lift your chest forward and up, keeping the shoulders away from the ears.',
      'Keep the elbows softly bent and the neck long.',
      'Breathe, hold, then lower slowly.',
    ],
    postureTips: [
      'Lengthen the spine before lifting the chest.',
      'Keep the ribs from flaring too much.',
      'Gaze forward rather than cranking the neck back.',
    ],
    breathing: ['Inhale as you lift the chest.', 'Exhale as you lower.'],
    benefits: [
      'Strengthens the back and opens the chest.',
      'Improves spinal extension and posture.',
      'Counters time spent sitting and looking at screens.',
    ],
    commonMistakes: [
      'Pushing up with straight arms and compressing the lower back.',
      'Shrugging the shoulders.',
      'Tilting the head too far back.',
    ],
    modifications: [
      'Keep the forearms on the floor for a gentler sphinx variation.',
      'Lift only a few inches and focus on lengthening.',
    ],
    safety: [
      'Avoid this pose if back extension is painful.',
      'Keep the movement gentle and pain-free.',
    ],
  },
  {
    id: 'downward-dog',
    name: 'Downward Dog',
    category: 'Yoga & Stretching',
    difficulty: 'Beginner',
    image: image('downward-dog'),
    summary:
      'A full-body stretch that lengthens the back line and builds strength in the shoulders and legs.',
    description:
      'Downward dog is an inverted V shape that stretches the hamstrings and calves while strengthening the arms and shoulders. Bend the knees as much as you need to keep the spine long.',
    targetMuscles: ['Hamstrings', 'Calves', 'Shoulders', 'Back'],
    equipment: ['Mat'],
    durationSeconds: 40,
    sets: 2,
    reps: 'Hold 30–45 seconds',
    caloriesPerMinute: 3,
    startingPosition:
      'Start on hands and knees with hands under shoulders and knees under hips.',
    instructions: [
      'Tuck your toes and lift your hips up and back.',
      'Press your hands into the mat and lengthen your arms.',
      'Bend your knees generously to find a long spine.',
      'Let your heels reach toward the floor without forcing them.',
      'Hold, breathe and slowly lower your knees to finish.',
    ],
    postureTips: [
      'Prioritise a long spine over straight legs.',
      'Spread your fingers and press through the base of each finger.',
      'Relax the neck and let the head hang naturally.',
    ],
    breathing: ['Inhale to lengthen the spine.', 'Exhale to sink a little deeper.'],
    benefits: [
      'Stretches the hamstrings, calves and back.',
      'Strengthens the shoulders and arms.',
      'Energising transition between poses.',
    ],
    commonMistakes: [
      'Locking the knees and rounding the back.',
      'Letting the shoulders collapse toward the ears.',
      'Forcing the heels to touch the floor.',
    ],
    modifications: [
      'Keep the knees deeply bent.',
      'Place the hands on a bench or wall for a gentler angle.',
    ],
    safety: [
      'Keep the neck relaxed and avoid pressing into pain.',
      'Come down slowly if you feel lightheaded.',
    ],
  },
  {
    id: 'cat-cow',
    name: 'Cat-Cow Stretch',
    category: 'Yoga & Stretching',
    difficulty: 'Beginner',
    image: image('cat-cow'),
    summary:
      'A gentle spinal flow that improves mobility and eases tension through the back and neck.',
    description:
      'Cat-cow links breath and movement. Move slowly between rounding and arching the spine, letting the breath lead. It is a perfect morning wake-up or desk-break stretch.',
    targetMuscles: ['Spine', 'Core', 'Back', 'Neck'],
    equipment: ['Mat'],
    durationSeconds: 40,
    sets: 2,
    reps: '8–10 slow rounds',
    caloriesPerMinute: 2.5,
    startingPosition:
      'Start on hands and knees with hands under shoulders, knees under hips and a neutral spine.',
    instructions: [
      'Inhale and drop your belly, lifting your chest and tailbone for cow pose.',
      'Exhale and round your spine, tucking your chin and pelvis for cat pose.',
      'Move slowly between the two shapes with your breath.',
      'Keep the elbows soft and shoulders away from the ears.',
      'Finish in a neutral tabletop position.',
    ],
    postureTips: [
      'Move one vertebra at a time.',
      'Keep the neck long rather than collapsing it.',
      'Let the breath set the pace.',
    ],
    breathing: ['Inhale for cow pose.', 'Exhale for cat pose.'],
    benefits: [
      'Improves spinal mobility and body awareness.',
      'Eases stiffness from sitting.',
      'Warms up the back before training.',
    ],
    commonMistakes: [
      'Rushing through the movement.',
      'Locking the elbows.',
      'Only moving the lower back instead of the whole spine.',
    ],
    modifications: [
      'Perform seated cat-cow in a chair if the floor is difficult.',
      'Reduce the range and keep the motion gentle.',
    ],
    safety: [
      'Use a mat or cushion under the knees.',
      'Move within a pain-free range.',
    ],
  },
  {
    id: 'standing-forward-bend',
    name: 'Standing Forward Bend',
    category: 'Yoga & Stretching',
    difficulty: 'Beginner',
    image: image('standing-forward-bend'),
    summary:
      'A calming hamstring and back stretch that lets gravity do the work.',
    description:
      'Standing forward bend lengthens the whole back line. Keep the knees soft and let the head hang; there is no need to reach the floor to get the benefit.',
    targetMuscles: ['Hamstrings', 'Lower Back', 'Calves'],
    equipment: ['Mat, optional block or books'],
    durationSeconds: 40,
    sets: 2,
    reps: 'Hold 30–45 seconds',
    caloriesPerMinute: 2,
    startingPosition:
      'Stand tall with feet hip-width apart and knees soft.',
    instructions: [
      'Hinge forward from the hips and let your torso fold over your legs.',
      'Let your arms hang or hold opposite elbows.',
      'Keep a soft bend in the knees and let your head relax.',
      'Shift your weight slightly forward into the balls of your feet.',
      'Breathe slowly, then roll up to standing one vertebra at a time.',
    ],
    postureTips: [
      'Keep the knees soft to protect the lower back.',
      'Let the neck be heavy and relaxed.',
      'Ground evenly through both feet.',
    ],
    breathing: ['Inhale to lengthen the spine.', 'Exhale to soften deeper into the fold.'],
    benefits: [
      'Stretches the hamstrings and calves.',
      'Decompresses the spine and calms the mind.',
      'A simple reset after long periods of sitting.',
    ],
    commonMistakes: [
      'Locking the knees to force a deeper fold.',
      'Yanking the head toward the floor.',
      'Bouncing in the stretch.',
    ],
    modifications: [
      'Bend the knees deeply and rest your hands on your thighs.',
      'Practise seated forward fold instead.',
    ],
    safety: [
      'Avoid this pose if you feel dizzy when your head is below your heart.',
      'Roll up slowly to prevent lightheadedness.',
    ],
  },
];
