export const gymData = {
  name: "PULSE FITNESS",
  stats: [
    { label: "Active Members", value: "2500+" },
    { label: "Expert Trainers", value: "24" },
    { label: "Weekly Classes", value: "150+" },
    { label: "Years Experience", value: "10" }
  ],
  programs: [
    {
      id: "strength",
      title: "Strength & Conditioning",
      description: "Build muscle, increase power, and improve overall functional strength with our specialized equipment and coaching.",
      icon: "Dumbbell",
      details: "Our Strength & Conditioning program is designed to help you break plateaus. We combine barbell training, Olympic lifting, and functional movements to create a comprehensive routine. Suitable for all levels, from beginners learning form to advanced lifters seeking new PRs."
    },
    {
      id: "hiit",
      title: "HIIT Burn",
      description: "High-Intensity Interval Training designed to torch calories, boost metabolism, and push your limits.",
      icon: "Activity",
      details: "Get ready to sweat. HIIT Burn alternates short periods of intense anaerobic exercise with less intense recovery periods. You'll use kettlebells, battle ropes, plyo boxes, and your own bodyweight to maximize calorie burn in just 45 minutes."
    },
    {
      id: "yoga",
      title: "Power Yoga",
      description: "Enhance flexibility, core strength, and mental focus in our dynamic and challenging yoga sessions.",
      icon: "Flower2",
      details: "A fitness-based approach to Vinyasa-style yoga. Focus on linking conscious breath with a vigorous and mindful flow. You will build strength, flexibility and concentration while cleansing the body and calming the mind."
    },
    {
      id: "boxing",
      title: "Boxing/Striking",
      description: "Learn technique, build endurance, and relieve stress with high-energy heavy bag and mitt work.",
      icon: "Target",
      details: "Learn the sweet science. This class covers fundamental boxing techniques, footwork, and combinations. A fantastic cardio workout that also builds upper body and core strength while teaching real self-defense skills."
    },
    {
      id: "crossfit",
      title: "Cross Training",
      description: "Constantly varied functional movements executed at high intensity across broad time and modal domains.",
      icon: "Flame",
      details: "Our most demanding program. We combine gymnastics, weightlifting, and metabolic conditioning in varied workouts every day. Scalable to any fitness level, but designed to push you to your absolute best."
    },
    {
      id: "spin",
      title: "Rhythm Spin",
      description: "Immersive indoor cycling driven by bass-heavy beats, challenging climbs, and fast sprints.",
      icon: "Bike",
      details: "Clip in and zone out. Our Rhythm Spin classes take place in a darkened room with an incredible sound system. It's a full-body cardio workout that feels more like a night out than a gym session."
    }
  ],
  trainers: [
    {
      id: "t1",
      name: "Marcus Thorne",
      specialty: "Head Strength Coach",
      image: "https://static.vecteezy.com/system/resources/thumbnails/046/837/306/small/fitness-trainer-smiling-in-gym-with-dumbbells-diverse-trainer-health-and-wellness-promotion-professional-athlete-strength-training-coach-photo.jpg",
      socials: { instagram: "#", twitter: "#" }
    },
    {
      id: "t2",
      name: "Elena Rostova",
      specialty: "Yoga & Mobility",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      socials: { instagram: "#", twitter: "#" }
    },
    {
      id: "t3",
      name: "Jaxson 'Jax' Vance",
      specialty: "HIIT & Conditioning",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      socials: { instagram: "#", twitter: "#" }
    },
    {
      id: "t4",
      name: "Sarah Jenkins",
      specialty: "Boxing Coach",
      image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      socials: { instagram: "#", twitter: "#" }
    }
  ],
  pricing: [
    {
      id: "basic",
      name: "Basic",
      monthlyPrice: 49,
      yearlyPrice: 490,
      features: [
        "Full Gym Access",
        "Locker Room & Showers",
        "1 Free PT Session",
        "Free Wi-Fi"
      ]
    },
    {
      id: "pro",
      name: "Pro",
      monthlyPrice: 89,
      yearlyPrice: 890,
      isPopular: true,
      features: [
        "Everything in Basic",
        "Unlimited Group Classes",
        "Access to Sauna & Spa",
        "Monthly Body Composition Scan"
      ]
    },
    {
      id: "elite",
      name: "Elite",
      monthlyPrice: 149,
      yearlyPrice: 1490,
      features: [
        "Everything in Pro",
        "4 Personal Training Sessions/mo",
        "Priority Class Booking",
        "Free Towel Service",
        "Guest Pass (2/mo)"
      ]
    }
  ],
  schedule: {
    Mon: [
      { time: "06:00 AM", class: "HIIT Burn", trainer: "Jaxson Vance" },
      { time: "09:00 AM", class: "Power Yoga", trainer: "Elena Rostova" },
      { time: "05:30 PM", class: "Strength", trainer: "Marcus Thorne" },
      { time: "07:00 PM", class: "Boxing", trainer: "Sarah Jenkins" }
    ],
    Tue: [
      { time: "06:30 AM", class: "Rhythm Spin", trainer: "Guest Instructor" },
      { time: "12:00 PM", class: "Cross Training", trainer: "Jaxson Vance" },
      { time: "06:00 PM", class: "Power Yoga", trainer: "Elena Rostova" }
    ],
    Wed: [
      { time: "06:00 AM", class: "Strength", trainer: "Marcus Thorne" },
      { time: "10:00 AM", class: "Boxing", trainer: "Sarah Jenkins" },
      { time: "05:30 PM", class: "HIIT Burn", trainer: "Jaxson Vance" },
      { time: "07:00 PM", class: "Rhythm Spin", trainer: "Guest Instructor" }
    ],
    Thu: [
      { time: "06:30 AM", class: "Power Yoga", trainer: "Elena Rostova" },
      { time: "12:00 PM", class: "Cross Training", trainer: "Jaxson Vance" },
      { time: "06:00 PM", class: "Strength", trainer: "Marcus Thorne" }
    ],
    Fri: [
      { time: "06:00 AM", class: "HIIT Burn", trainer: "Jaxson Vance" },
      { time: "09:00 AM", class: "Boxing", trainer: "Sarah Jenkins" },
      { time: "05:00 PM", class: "Rhythm Spin", trainer: "Guest Instructor" }
    ],
    Sat: [
      { time: "08:00 AM", class: "Cross Training", trainer: "Jaxson Vance" },
      { time: "10:00 AM", class: "Power Yoga", trainer: "Elena Rostova" },
      { time: "12:00 PM", class: "Strength Open Gym", trainer: "Marcus Thorne" }
    ],
    Sun: [
      { time: "09:00 AM", class: "Active Recovery", trainer: "Elena Rostova" },
      { time: "11:00 AM", class: "Open Gym", trainer: "Staff" }
    ]
  },
  testimonials: [
    {
      id: 1,
      quote: "Joining PULSE was the best decision I made this year. The community pushes you to be your absolute best. I've never felt stronger.",
      author: "David M.",
      role: "Member for 2 years"
    },
    {
      id: 2,
      quote: "The coaches actually care about your form and progress. It's not just a place to sweat, it's a place to grow and learn.",
      author: "Samantha K.",
      role: "Member for 8 months"
    },
    {
      id: 3,
      quote: "As someone who was intimidated by lifting, the trainers here made me feel completely at home. Incredible vibe.",
      author: "James L.",
      role: "Member for 1 year"
    },
    {
      id: 4,
      quote: "The facility is spotless, the equipment is top-tier, and the energy in the HIIT classes is absolutely unmatched.",
      author: "Priya T.",
      role: "Member for 3 years"
    }
  ],
  gallery: [
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1593079831268-3381b0c0239b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1522898467493-49726bf28798?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
  ]
};
