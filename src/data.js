// ---------- EDIT YOUR CONTENT HERE ----------
export const SOCIAL = {
  instagram: 'https://instagram.com/royaltouchkanpur',
  whatsapp: 'https://wa.me/919336051388'
}

const note = 'Above rates are subject to change based on hair length and texture'
const makeup = (title, p) => ({ title, rows: [['Basic', p[0]], ['H.D.', p[1]], ['Air-Brush', p[2]], ['Signature', p[3]]] })

// PDF pages 7-12 -> MALE only
export const MALE = [
  { // 7
    left: { sections: [{ title: 'Hair Grooming', rows: [['Shave', '₹100'], ['Beard Trimming', '₹150'],
      ['Haircut (Without Hair Wash)', '₹150'], ['Hair Styling', '₹150'], ['Regular Shampoo & Conditioning', '₹150']] }] },
    right: { sections: [{ title: 'Hair Transformation', note, rows: [['Rebonding', '₹2500'], ['Smoothening', '₹2500'],
      ['Perming', '₹2500'], ['Keratin', '₹2500'], ['Botox', '₹2500 Onwards']] }] }
  },
  { // 8
    left: { sections: [
      { title: 'Hair Spa', rows: [['Nourishing', '₹800'], ['Keratin', '₹1000'], ['Advanced', '₹1500']] },
      { title: 'Hair Treatments', rows: [['Deep Conditioning', '₹800'], ['Protein Treatment', '₹1500'],
        ['Anti Dandruff', '₹1500'], ['Anti Hairfall', '₹1500'], ['Anti Damage', '₹1800']] }] },
    right: { sections: [{ title: 'Hair Colour', rows: [['Beard Colour', '₹300&₹400'], ['Global Colour', '₹500&800'],
      ['Global Colour (Ammonia Free)', '₹1000'], ['Highlights/Streaks', '₹200'], ['Highlights Crazy Color', '₹400'],
      ['Crown Highlights', '₹2000'], ['Global Highlights', '₹2500']] }] }
  },
  { // 9
    left: { sections: [
      { title: 'Head Message', rows: [['Olive', '₹400'], ['Almond', '₹500'], ['Coconut', '₹600']] },
      { title: 'Hair Wash', rows: [['Basic', '₹150'], ['Keratin', '₹250'], ['Extension', '₹600']] }] },
    right: { sections: [{ title: 'Hair Patch Services', rows: [['Basic Service', '₹500'], ['Advanced Service', '₹700'],
      ['New Patch (Human Hair)', '₹7000 Onwards']] }] }
  },
  { // 10 – full width table
    full: { title: 'Body Grooming', heads: ['', 'Trimming', 'Gel/Rica'], rows: [
      ['Full Arms', '₹300', '₹500/₹600'], ['Half Arms', '₹150', '₹300/₹400'], ['Under Arms', '₹200', '₹200/₹300'],
      ['Half Legs', '₹300', '₹600/₹700'], ['Full Legs', '₹600', '₹1000/₹1100'], ['Full Body', '₹2000', '₹4000/₹5000'],
      ['Full Front / Back', '₹400', '₹700/₹1000']] }
  },
  { // 11
    left: { sections: [{ title: 'D - Tan / Bleach', rows: [['Face', '₹300'], ['Face & Neck', '₹500'], ['Underarms', '₹300'],
      ['Full Legs', '₹1000'], ['Full Hands', '₹1000'], ['Half Arms', '₹500'], ['Half Legs', '₹500'], ['Full Body', '₹3500']] }] },
    right: { sections: [
      { title: 'Groom Makeup', rows: [['Basic', '₹2500'], ['HD', '₹3500']] },
      { callout: 'Groom Pre-Packages also available, on next page' }] }
  },
  { // 12
    left: { sections: [{ title: 'Silver', items: ['Haircut (2)', 'Face D-Tan (2)', 'Facial (Lotus)', 'Hair Spa/Hair Colour',
      'Glowing Face Mask', 'Clean-Up (Lotus)'], was: '₹6000', price: '₹5000' }] },
    right: { sections: [{ title: 'Gold', items: ['Haircut & Beard Styling (2)', 'Face & Neck D-Tan (2)', 'Whitening Facial (O3+)',
      'Full Body Trimming', 'Whitening Mask', 'Eyebrow Setting', 'Deep Conditioning', 'Spa/Global Colour'],
      was: '₹8500', price: '₹7000' }] }
  }
]

// PDF pages 13-20 -> FEMALE only
export const FEMALE = [
  { // 13
    left: { sections: [{ title: 'Hair Grooming', rows: [['Haircut (Without Hair Wash)', '₹500'], ['Hair Trimming', '₹250'],
      ['Blow Dryer (In Out Spiral Curls)', '₹300'], ['Ironing', '₹500'], ['Curls / Crimp / Tongs', '₹700'], ['Hair Do', '₹700']] }] },
    right: { sections: [{ title: 'Hair Transformation', note, rows: [['Rebonding', '₹4000'], ['Smoothening', '₹4500'],
      ['Perming', '₹6000'], ['Keratin', '₹5000'], ['Botox/Nano-Plastia', '₹6000'], ['Kera-Smooth', '₹7000 Onwards']] }] }
  },
  { // 14
    left: { sections: [
      { title: 'Hair Spa', rows: [['Nourishing', '₹1000'], ['Keratin', '₹2000'], ['Deep Conditioning', '₹2000']] },
      { title: 'Hair Treatments', rows: [['Protein Treatment', '₹2000'], ['Anti Dandruff', '₹2000'],
        ['Anti Hairfall', '₹2000'], ['Anti Damage', '₹2000']] }] },
    right: { sections: [{ title: 'Hair Colour', rows: [['Root Touch-Up', '₹800 Onwards'], ['Root Touch-Up (Ammonia Free)', '₹1200'],
      ['Global Colour', '₹4000'], ['Highlights (per Streak)', '₹300'], ['Highlights (Crazy colour, per Streak)', '₹500'],
      ['Crown Highlights', '₹2500'], ['Global Highlights', '₹5000'], ['Ombre / Balayage', '₹5000']] }] }
  },
  { // 15
    left: { sections: [
      { title: 'Head Message', rows: [['Olive', '₹500'], ['Almond', '₹600'], ['Coconut', '₹700']] },
      { title: 'Hair Wash', rows: [['Basic', '₹300'], ['Keratin', '₹500'], ['Extension', '₹850']] }] },
    right: { sections: [{ title: 'D - Tan / Bleach', rows: [['Face', '₹500'], ['Face & Neck', '₹800'], ['Underarms', '₹300'],
      ['Full Legs', '₹700'], ['Full Hands', '₹600'], ['Half Arms', '₹300'], ['Half Legs', '₹400'], ['Full Body', '₹2500']] }] }
  },
  { // 16
    left: { sections: [
      { title: 'Face Grooming', head: 'THREAD/WAX', rows: [['Eyebrows', '₹40/₹100'], ['Upper Lip', '₹30/₹70'],
        ['Chin Area', '₹30/₹100'], ['Forehead', '₹30/₹100'], ['Side Locks', '₹70/₹100'], ['Full Face', '₹200/₹400']] },
      { rows: [['Bikini Wax (Rica)', '₹2000']] }] },
    right: { sections: [{ title: 'Body Waxing', head: 'GEL/RICA', rows: [['Full Arms', '₹350/₹550'], ['Half Arms', '₹200/₹350'],
      ['Under Arms', '₹150/₹200'], ['Half Legs', '₹350/₹600'], ['Full Legs', '₹800/₹1000'], ['Full Body', '₹2500/₹3500'],
      ['Full Front / Back', '₹1000/₹1500'], ['Half Front / Back', '₹600/₹1000']] }] }
  },
  { // 17
    left: { sections: [makeup('Party Makeup', ['₹2500', '₹3500', '₹4500', '₹5500'])] },
    right: { sections: [makeup('Engagement Makeup', ['₹5000', '₹7000', '₹9000', '₹12000'])] }
  },
  { // 18
    left: { sections: [{ ...makeup('Bridal Makeup', ['₹10000', '₹12000', '₹16000', '₹20000']),
      rows: [['Basic', '₹10000'], ['H.D.', '₹12000'], ['Air-Brush', '₹16000'], ['Signature', '₹20000'], ['Maharani', '₹30000']] }] },
    right: { sections: [makeup('Reception Makeup', ['₹5000', '₹7000', '₹9000', '₹12000']),
      { callout: 'Bridal Pre-Packages also available, from next page' }] }
  },
  { // 19
    left: { sections: [{ title: 'Silver', items: ['Fruit Facial, Lotus Facial', 'Face & Neck D-Tan', 'Body Bleach', 'Press-On Nail',
      'Tummy & Back Wax', 'Hair Wash', 'Eyebrow, Upper Lip, Forehead, Full Arm, Half Leg, Side-Lock Wax',
      'Basic Pedicure & Manicure'], was: '₹10000', price: '₹8000' }] },
    right: { sections: [{ title: 'Gold', items: ['Bridal Richfeel Facial', 'Bridal O3+ Whitening Facial', 'Full Body & Face Wax',
      'Full Body Bleach', 'Body Polishing', 'Press-On Nails', 'Nourishing Hair Spa', 'Lotus Manicure & Pedicure'],
      was: '₹20000', price: '₹15000' }] }
  },
  { // 20
    left: { sections: [{ title: 'Diamond', cols2: true, items: ['Casmara Facial', 'Korean Facial', 'Full Body Wax', 'Bikini Wax',
      'Body Polishing (Lavender)', 'Full Body D-Tan', 'O3+ Manicure', 'O3+ Pedicure', 'Nail extension', 'Full face wax',
      'Protein & Keratin spa'], was: '₹26000', price: '₹20000' }] },
    right: { sections: [{ callout: 'All of the above pre-bridal packages can be tailored according to your specific needs, please ask staff for further assistance.' }] }
  }
]

// PDF pages 3-6 -> COMMON (shown after the gender-specific pages, for both)
export const COMMON = [
  { // 3
    left: { sections: [{ title: 'Cleanup', rows: [['Basic', '₹500'], ['Fruit', '₹750'], ['Lotus', '₹1000'], ['Vitamin-C', '₹1500'],
      ['O3+', '₹1500'], ['Richfeel Herbal', '₹1500'], ['Casmara', '₹2000']] }] },
    right: { sections: [{ title: 'Facial', rows: [['Fruit', '₹1000'], ['Lotus Hydra Vital', '₹1500'], ['Lotus Instafair', '₹2000'],
      ['Vitamin-C', '₹2000'], ['Lotus Gold Sheen', '₹3200'], ['O3+ Whitening', '₹3200'], ['Richfeel Herbal', '₹3500'],
      ['Hydra', '₹3500'], ['Casmara', '₹4500']] }] }
  },
  { // 4
    left: { sections: [
      { title: 'Full Body Waxing', rows: [['Female', '₹3500'], ['Male', '₹4500']] },
      { title: 'Body Polishing', rows: [['Basic', '₹3000'], ['Advanced', '₹4000']] }] },
    right: { sections: [{ title: 'Baby Hair Cut', rows: [['Baby Boy Hair Cut (0–6 YRS)', '₹200'],
      ['Baby Girl Hair Cut (0–6 YRS)', '₹250'], ['Baby Girl Hair Cut (7–12 YRS)', '₹350'], ['Baby Head Shave', '₹501']] }] }
  },
  { // 5
    left: { sections: [{ title: 'Manicure & Pedicure', rows: [['Basic Manicure', '₹500'], ['Lotus Manicure', '₹750'],
      ['O3+ Manicure', '₹1000'], ['Basic Pedicure', '₹600'], ['Lotus Pedicure', '₹850'], ['O3+ Pedicure', '₹1100'],
      ['Nail Polish', '₹200'], ['Crack Heel Treatment', '₹1200']] }] },
    right: { sections: [{ title: 'Permanent Eyelash Extension', rows: [['Classic', '₹3500'], ['Hybrid', '₹4500'],
      ['Volume', '₹5500'], ['Mega', '₹6500']] }] }
  },
  { // 6 – full width, two halves
    full: { title: 'Nails', halves: [
      [['Gel Extension (with Art)', '₹2000'], ['Acrylic Extension (with Art)', '₹2000'], ['One Stone', '₹10'],
       ['Ombre Art (2 fingers)', '₹100'], ['Cat Eye (2 fingers)', '₹300'], ['3D Art (One hand)', '₹500']],
      [['Sugar Glitter Nail (2 Fingers)', '₹100'], ['Gel Paint per Hand', '₹350'], ['Inbuilt Art (2 Fingers)', '₹200'],
       ['French Nail Paint', '₹200'], ['Nail Removal', '₹700'], ['Nail Refilling', '₹1000'],
       ['Press-Ons', 'Starting from ₹500']]] }
  }
]

// Male: 7-12 then common 3-6.  Female: 13-20 then common 3-6.
export const sequence = (gender) => [...(gender === 'male' ? MALE : FEMALE), ...COMMON]
