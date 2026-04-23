export const MAJORS = ['TKR', 'TKJ', 'AK', 'MP'];

export const INITIAL_CLASSES = [
  { name: 'X TKR 1', major: 'TKR' }, { name: 'X TKR 2', major: 'TKR' }, { name: 'X TKR 3', major: 'TKR' }, { name: 'X TKR 4', major: 'TKR' }, { name: 'X TKR 5', major: 'TKR' },
  { name: 'X TKJ 1', major: 'TKJ' }, { name: 'X TKJ 2', major: 'TKJ' }, { name: 'X TKJ 3', major: 'TKJ' }, { name: 'X TKJ 4', major: 'TKJ' },
  { name: 'X AK 1', major: 'AK' }, { name: 'X AK 2', major: 'AK' },
  { name: 'X MP 1', major: 'MP' }, { name: 'X MP 2', major: 'MP' }, { name: 'X MP 3', major: 'MP' },
  { name: 'XI TKR 1', major: 'TKR' }, { name: 'XI TKR 2', major: 'TKR' }, { name: 'XI TKR 3', major: 'TKR' }, { name: 'XI TKR 4', major: 'TKR' },
  { name: 'XI TKJ 1', major: 'TKJ' }, { name: 'XI TKJ 2', major: 'TKJ' }, { name: 'XI TKJ 3', major: 'TKJ' }, { name: 'XI TKJ 4', major: 'TKJ' },
  { name: 'XI AK 1', major: 'AK' }, { name: 'XI AK 2', major: 'AK' },
  { name: 'XI MP 1', major: 'MP' }, { name: 'XI MP 2', major: 'MP' },
  { name: 'XII TKR 1', major: 'TKR' }, { name: 'XII TKR 2', major: 'TKR' }, { name: 'XII TKR 3', major: 'TKR' }, { name: 'XII TKR 4', major: 'TKR' }, { name: 'XII TKR 5', major: 'TKR' },
  { name: 'XII TKJ 1', major: 'TKJ' }, { name: 'XII TKJ 2', major: 'TKJ' }, { name: 'XII TKJ 3', major: 'TKJ' }, { name: 'XII TKJ 4', major: 'TKJ' },
  { name: 'XII AK 1', major: 'AK' }, { name: 'XII AK 2', major: 'AK' },
  { name: 'XII MP 1', major: 'MP' }, { name: 'XII MP 2', major: 'MP' }
];

export const INITIAL_ROOMS = [
  ...Array.from({ length: 39 }, (_, i) => ({ id: `T${i+1}`, name: `Ruang Teori ${i+1}`, type: 'Teori', major: 'All' })),
  { id: 'B_TKR_1', name: 'Bengkel Otomotif 1', type: 'Praktik', major: 'TKR' },
  { id: 'B_TKR_2', name: 'Bengkel Otomotif 2', type: 'Praktik', major: 'TKR' },
  { id: 'B_TKR_3', name: 'Bengkel Otomotif 3', type: 'Praktik', major: 'TKR' },
  { id: 'L_TKJ_1', name: 'Lab Jaringan 1', type: 'Praktik', major: 'TKJ' },
  { id: 'L_TKJ_2', name: 'Lab Jaringan 2', type: 'Praktik', major: 'TKJ' },
  { id: 'L_AK_1', name: 'Lab Akuntansi 1', type: 'Praktik', major: 'AK' },
  { id: 'L_MP_1', name: 'Lab Manajemen 1', type: 'Praktik', major: 'MP' },
  { id: 'L_INFO_1', name: 'Lab Informatika Umum 1', type: 'Praktik', major: 'All' },
  { id: 'L_INFO_2', name: 'Lab Informatika Umum 2', type: 'Praktik', major: 'All' },
];

const TEACHER_CODES = [
  '14', '30', '34', '61', '63', '76', '82', '96', '97', '101', '105', '106', '107', '113', '114', 
  '118', '119', '121', '122', '124', '126', '129', '130', '133', '134', '136', '137', '140', '142', 
  '144', '145', '146', '147', '148', '149', '150', '151', '152', '153', '154', '155', '156', '157', 
  '158', '159', '160', '161', 'HF', 'FK', 'VT'
];

export const INITIAL_TEACHERS = TEACHER_CODES.map((code, idx) => ({
  code: code,
  name: `Guru ${code}`,
  type: idx % 2 === 0 ? 'Umum' : 'Jurusan'
}));

export const INITIAL_SUBJECTS = [
  { name: 'B.INDO', isBlock: false, defaultDuration: 2 },
  { name: 'MTK', isBlock: false, defaultDuration: 2 },
  { name: 'B.INGG', isBlock: false, defaultDuration: 2 },
  { name: 'SEJARAH', isBlock: false, defaultDuration: 2 },
  { name: 'AGAMA', isBlock: false, defaultDuration: 2 },
  { name: 'PKN', isBlock: false, defaultDuration: 2 },
  { name: 'PENJAS', isBlock: false, defaultDuration: 2 },
  { name: 'SENI', isBlock: false, defaultDuration: 2 },
  { name: 'PLH', isBlock: false, defaultDuration: 2 },
  { name: 'PKK 1', isBlock: false, defaultDuration: 2 },
  { name: 'PKK 2', isBlock: false, defaultDuration: 2 },
  { name: 'PPM 1', isBlock: false, defaultDuration: 2 },
  { name: 'PPM 2', isBlock: false, defaultDuration: 2 },
  { name: 'PCPT 1', isBlock: false, defaultDuration: 2 },
  { name: 'PCPT 2', isBlock: false, defaultDuration: 2 },
  { name: 'PLKR 1', isBlock: false, defaultDuration: 2 },
  { name: 'PLKR 2', isBlock: false, defaultDuration: 2 },
  { name: 'AIJ', isBlock: false, defaultDuration: 2 },
  { name: 'ASI', isBlock: false, defaultDuration: 2 },
  { name: 'PAD', isBlock: false, defaultDuration: 2 },
  { name: 'PAJAK', isBlock: false, defaultDuration: 2 },
  { name: 'ALP', isBlock: false, defaultDuration: 2 },
  { name: 'AU', isBlock: false, defaultDuration: 2 },
  { name: 'Humas', isBlock: false, defaultDuration: 2 },
  { name: 'PKS', isBlock: false, defaultDuration: 2 },
  { name: 'INFORM', isBlock: false, defaultDuration: 2 },
  { name: 'IPAS', isBlock: false, defaultDuration: 2 },
  { name: 'SUNDA', isBlock: false, defaultDuration: 2 },
  { name: 'B. JPN', isBlock: false, defaultDuration: 2 },
  { name: 'TLI', isBlock: false, defaultDuration: 2 },
  { name: 'PP', isBlock: false, defaultDuration: 2 },
  { name: 'KID', isBlock: false, defaultDuration: 2 },
  { name: 'GT', isBlock: false, defaultDuration: 2 },
  { name: 'DK', isBlock: false, defaultDuration: 2 },
  { name: 'PRAKTIK', isBlock: true, defaultDuration: 10 },
  { name: 'Koding/AI', isBlock: true, defaultDuration: 4 }
];

export const DAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];

export const TIME_SLOTS = [
  { id: 1, label: '07:00 - 07:40', isBreak: false },
  { id: 2, label: '07:40 - 08:20', isBreak: false },
  { id: 3, label: '08:20 - 09:00', isBreak: false },
  { id: 4, label: '09:00 - 09:40', isBreak: false },
  { id: 5, label: '09:40 - 10:00', isBreak: true, labelBreak: 'ISTIRAHAT 1' },
  { id: 6, label: '10:00 - 10:40', isBreak: false },
  { id: 7, label: '10:40 - 11:20', isBreak: false },
  { id: 8, label: '11:20 - 12:00', isBreak: false },
  { id: 9, label: '12:00 - 12:40', isBreak: true, labelBreak: 'ISHOMA' },
  { id: 10, label: '12:40 - 13:20', isBreak: false },
  { id: 11, label: '13:20 - 14:00', isBreak: false },
  { id: 12, label: '14:00 - 14:40', isBreak: false },
  { id: 13, label: '14:40 - 15:20', isBreak: false },
  { id: 14, label: '15:20 - 15:40', isBreak: true, labelBreak: 'ISTIRAHAT 2' },
  { id: 15, label: '15:40 - 16:20', isBreak: false },
  { id: 16, label: '16:20 - 17:00', isBreak: false },
];

export const INITIAL_TEACHER_AVAILABILITY = {};
INITIAL_TEACHERS.forEach(t => {
  INITIAL_TEACHER_AVAILABILITY[t.code] = {
    days: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'],
    subjects: t.type === 'Umum' ? ['MTK', 'B.INDO', 'B.INGG', 'SEJARAH', 'AGAMA'] : ['PRAKTIK', 'Koding/AI', 'INFORM', 'ASI']
  };
});

export const INITIAL_TEACHING_LOADS = [
  ...INITIAL_TEACHERS.filter(t => t.type === 'Jurusan').flatMap((t, idx) => [
    {
      id: `L_J1_${idx}`,
      teacherCode: t.code,
      subject: 'PRAKTIK',
      targetGrade: ['X', 'XI', 'XII'][idx % 3],
      targetMajor: ['TKR', 'TKJ', 'AK', 'MP'][idx % 4],
      duration: 10
    },
    {
      id: `L_J2_${idx}`,
      teacherCode: t.code,
      subject: 'INFORM',
      targetGrade: ['X', 'XI', 'XII'][(idx+1) % 3],
      targetMajor: 'All',
      duration: 4
    }
  ]),
  ...INITIAL_TEACHERS.filter(t => t.type === 'Umum').flatMap((t, idx) => [
    {
      id: `L_U1_${idx}`,
      teacherCode: t.code,
      subject: ['MTK', 'B.INDO', 'B.INGG', 'SEJARAH', 'AGAMA'][idx % 5],
      targetGrade: 'All',
      targetMajor: 'All',
      duration: 4
    },
    {
      id: `L_U2_${idx}`,
      teacherCode: t.code,
      subject: ['PENJAS', 'SENI', 'PKN'][idx % 3],
      targetGrade: ['X', 'XI', 'XII'][idx % 3],
      targetMajor: 'All',
      duration: 2
    }
  ])
];
