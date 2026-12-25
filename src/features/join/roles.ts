export type Role = {
  id: string;
  name: string;
  purpose: string;
  responsibilities: { title?: string; text: string }[];
};

export const roles: Role[] = [
  {
    id: 'creative',
    name: 'Creative & Digital Media Lead',
    purpose: 'To translate Project Preserve Institute’s mission, vision, and creative direction into a cohesive visual identity and digital presence. Lead creative concept development, coordinate media contributors, develop social media content strategy, and oversee the production and presentation of visual and digital content across Project Preserve Institute’s platforms.',
    responsibilities: [
      {
        title: 'Creative direction',
        text: 'Understand Project Preserve Institute’s vision and translate it into actionable creative briefs and concepts.',
      },
      {
        title: 'Brand identity',
        text: 'Develop visual direction and maintain consistency across Project Preserve Institute’s materials.',
      },
      {
        title: 'Design',
        text: 'Conceptualize T-shirts, merchandise, campaign visuals, and other branded materials.',
      },
      {
        title: 'Media coordination',
        text: 'Aid with website upkeep, photographer, and videographer to ensure their work aligns with Project Preserve Institute’s vision.',
      },
      {
        title: 'Social media strategy',
        text: 'Develop content pillars, creative ideas, formats, and the content calendar.',
      },
      {
        title: 'Social media oversight',
        text: 'Guide and review the work of the person editing, preparing, and posting content.',
      },
      {
        title: 'Project management',
        text: 'Coordinate timelines, deliverables, creative reviews, and media assets.',
      },
    ],
  },
  {
    id: 'social',
    name: 'Social Media Manager',
    purpose: 'To grow our online presence and turn social media into a tool for our mission. This person tells the story of Project Preserve Institute by creating and sharing content that builds awareness and connects with supporters.',
    responsibilities: [
      { text: 'Manage the organization’s designated social media platforms and oversee content publishing.' },
      { text: 'Work with the Creative Lead to implement the established social media strategy, content pillars, and visual direction.' },
      { text: 'Develop captions and post descriptions that align with the organization’s messaging and tone.' },
      { text: 'Create simple graphics, photos, or short videos based on the content calendar and information provided.' },
      { text: 'Schedule and publish posts across platforms on the agreed timeline.' },
      { text: 'Collaborate with the creative team to source, organize, and prepare photos, videos, and other content for publication.' },
      { text: 'Edit and format content as needed to meet platform requirements and maintain consistency.' },
      { text: 'Monitor audience engagement, respond to relevant interactions, and communicate notable feedback or trends.' },
      { text: 'Ensure content is reviewed and approved by the appropriate team member before publishing.' },
    ],
  },
  {
    id: 'admin',
    name: 'Administrative Support',
    purpose: 'To serve as a flexible administrative resource to Project Preserve Institute, providing support across various functions, assisting with various tasks, coordinating activities, managing administrative needs, and ensuring the smooth execution of organizational operations.',
    responsibilities: [
      {
        title: 'Leadership support',
        text: 'Provide direct administrative assistance to Project Preserve Institute’s leadership, helping manage priorities, requests, and day-to-day needs.',
      },
      {
        title: 'Administrative coordination',
        text: 'Assist with scheduling meetings, coordinating appointments, preparing correspondence, and managing follow-ups.',
      },
      {
        title: 'Task & project assistance',
        text: 'Provide support for special projects, assignments, and initiatives as delegated by leadership.',
      },
      {
        title: 'Communication support',
        text: 'Help facilitate communication between leadership, team members, and external contacts.',
      },
      {
        title: 'Documentation & organization',
        text: 'Assist with preparing, organizing, maintaining, and retrieving organizational documents and records.',
      },
      {
        title: 'Operational assistance',
        text: 'Provide general support across teams to address administrative needs and help ensure tasks are completed.',
      },
      {
        title: 'Logistical support',
        text: 'Assist with coordinating meetings and travel arrangements.',
      },
      {
        title: 'Additional duties',
        text: 'Undertake miscellaneous administrative responsibilities and special assignments as needed.',
      },
    ],
  },
  {
    id: 'solicit',
    name: 'Solicitation Manager',
    purpose: 'To lead and coordinate efforts to secure financial contributions, donations, sponsorships, and other resources necessary to support Project Preserve Institute’s mission, initiatives, and operations.',
    responsibilities: [
      {
        title: 'Resource solicitation',
        text: 'Develop and execute strategies to solicit financial contributions, in-kind donations, and other organizational resources.',
      },
      {
        title: 'Donor outreach',
        text: 'Identify and engage potential donors, sponsors, and supporters.',
      },
      {
        title: 'Proposal development',
        text: 'Prepare solicitation letters, funding requests, sponsorship proposals, and other supporting materials.',
      },
      {
        title: 'Relationship management',
        text: 'Establish and maintain relationships with prospective and existing donors and contributors.',
      },
      {
        title: 'Campaign coordination',
        text: 'Coordinate fundraising and giving campaigns.',
      },
      {
        title: 'Resource tracking',
        text: 'Maintain records of solicitation efforts, commitments, contributions, and outstanding requests.',
      },
      {
        title: 'Strategic planning',
        text: 'Identify opportunities to expand the organization’s donor base and strengthen its resource development efforts.',
      },
      {
        title: 'Reporting',
        text: 'Provide leadership with updates on solicitation activities, progress, and resource acquisition.',
      },
    ],
  },
  {
    id: 'prayer',
    name: 'Prayer Team Lead',
    purpose: 'To provide leadership and direction to the Intercessory Team by coordinating prayer efforts, developing prayer strategies, and ensuring consistent prayer coverage for the organization’s leadership, members, activities, and initiatives. The role is responsible for mobilizing and guiding the team in fulfilling its commitment to intercession and corporate prayer.',
    responsibilities: [
      {
        title: 'Team leadership',
        text: 'Provide oversight and direction to the Intercessory Team.',
      },
      {
        title: 'Prayer coordination',
        text: 'Organize and coordinate prayer assignments, prayer meetings, and other designated prayer gatherings.',
      },
      {
        title: 'Prayer point development',
        text: 'Develop prayer points and themes to guide the organization’s collective prayer efforts.',
      },
      {
        title: 'Corporate prayer leadership',
        text: 'Plan and coordinate the team’s involvement in corporate prayer gatherings, including assigning members to lead designated sessions.',
      },
      {
        title: 'Event prayer coverage',
        text: 'Coordinate prayer assignments to ensure consistent intercession before, during, and throughout organizational events.',
      },
    ],
  },
];
