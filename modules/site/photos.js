// Real photos of our people and classes, each described once and reused.
// `position` keeps faces in view when a photo is cropped to fit.
const life = "/images/life";
const community = "/images/community";
const academy = "/images/academy/life";

export const photos = {
  class: { src: `${life}/class.webp`, alt: "Students with laptops and notebooks in a Digitanotion Academy class" },
  listening: { src: `${life}/class-listening.webp`, alt: "A full Digitanotion Academy class following a lesson in Awka" },
  trainer: { src: `${life}/trainer.webp`, alt: "A trainer explaining a point on the screen to a student" },
  seminar: { src: `${life}/seminar.webp`, alt: "Young people listening during a session at Digitanotion" },
  applause: { src: `${life}/applause.webp`, alt: "Students standing and clapping at the end of a class" },
  panel: { src: `${life}/capstone-panel.webp`, alt: "A presenter standing before a panel seated around a table with laptops and notes", position: "object-top" },
  graduates: { src: `${life}/graduates.webp`, alt: "Three Data Analysis graduates holding their Digitanotion certificates", position: "object-top" },
  graduatesSeated: { src: `${life}/graduates-and-panel.webp`, alt: "Three graduates holding their certificates, standing behind three seated guests", position: "object-top" },
  graduateFriend: { src: `${life}/graduate-and-team.webp`, alt: "A new graduate celebrating with a Digitanotion team member", position: "object-top" },
  team: { src: `${life}/team-outdoors.webp`, alt: "The Digitanotion team laughing together outdoors in branded shirts" },
  atWork: { src: `${life}/team-at-work.webp`, alt: "People working together on laptops at the Digitanotion office", position: "object-right" },
  laptops: { src: `${life}/team-laptops.webp`, alt: "A group sharing ideas around their laptops at the Digitanotion office", position: "object-left" },
  desk: { src: `${life}/desk.webp`, alt: "A desk with a laptop, books and a tripod at the Digitanotion office in Awka" },
  school: { src: `${life}/school-visit-tall.webp`, alt: "The Digitanotion team with a group outside a school in Awka", position: "object-bottom" },
  schoolTeam: { src: `${life}/school-team.webp`, alt: "Three Digitanotion team members on a visit to a school in Awka", position: "object-top" },
  instructor: { src: `${academy}/gallery-5.webp`, alt: "An instructor teaching a live cybersecurity class at Digitanotion Academy" },
  group: { src: `${academy}/gallery-2.webp`, alt: "Students working on laptops together in a Digitanotion Academy class" },
  sharing: { src: `${academy}/gallery-7.webp`, alt: "Students gathered around a laptop, learning from each other" },
  talking: { src: `${academy}/gallery-8.webp`, alt: "Students talking through a question at their laptops" },
  assembly: { src: `${community}/school-assembly.webp`, alt: "Hundreds of secondary school students seated outdoors for a CySAP Africa cyber hygiene talk" },
  schoolTalk: { src: `${community}/school-speaker.webp`, alt: "A speaker teaching online safety to a large group of students at a school assembly" },
  classroomVisit: { src: `${community}/school-classroom.webp`, alt: "Digitanotion volunteers walking between desks in a packed classroom" },
  listeningOutside: { src: `${community}/school-listening.webp`, alt: "Students listening to a CySAP Africa speaker outside their classrooms" },
  schoolHall: { src: `${community}/school-hall.webp`, alt: "Students in house colours listening to a cyber safety talk in their school hall" },
  staffTraining: { src: `${community}/staff-training.webp`, alt: "A Digitanotion trainer leading a cyber awareness session in a computer hall" },
  staffGroup: { src: `${community}/staff-group.webp`, alt: "Staff and the Digitanotion team outside the ICT unit at Nnamdi Azikiwe University" },
  schoolStaff: { src: `${community}/school-staff.webp`, alt: "The Digitanotion team with school staff after a visit", position: "object-top" },
  talents: { src: `${community}/talents.webp`, alt: "Young tech talents gathered around a table at a community meet-up" },
  volunteers: { src: `${community}/volunteers.webp`, alt: "Community volunteers laughing together outside after an event" },
};
