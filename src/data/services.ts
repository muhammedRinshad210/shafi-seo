import type { Service } from '../types';

export const servicesData: Service[] = [
  {
    id: 'local', iconName: 'MapPinned', title: 'Local SEO',
    shortDescription: 'Help nearby customers find your business on Google Search and Maps.',
    deliverables: ['Google Business Profile review', 'Location page recommendations', 'Listing and contact detail checks'],
  },
  {
    id: 'technical', iconName: 'ScanSearch', title: 'Technical SEO',
    shortDescription: 'Find the issues that stop Google from discovering or indexing key pages.',
    deliverables: ['Site crawl and indexing report', 'Speed and mobile checks', 'Prioritised fixes for your developer'],
  },
  {
    id: 'on-page', iconName: 'PanelsTopLeft', title: 'On-page SEO',
    shortDescription: 'Make your pages easier to understand, navigate and act on.',
    deliverables: ['Page titles and descriptions', 'Heading and internal link updates', 'Structured data review'],
  },
  {
    id: 'keywords', iconName: 'TextSearch', title: 'Keyword research',
    shortDescription: 'Learn how potential customers describe the problems you solve.',
    deliverables: ['Search terms grouped by intent', 'Keyword-to-page map', 'Content gaps and priorities'],
  },
  {
    id: 'strategy', iconName: 'NotebookPen', title: 'Content strategy',
    shortDescription: 'Give your writers a plan based on the questions buyers actually ask.',
    deliverables: ['Existing content review', 'Topic plan and writing briefs', 'Recommendations for updating old pages'],
  },
  {
    id: 'analysis', iconName: 'ChartNoAxesCombined', title: 'Competitor analysis',
    shortDescription: 'See where competitors reach your audience and where you can stand out.',
    deliverables: ['Search competitor shortlist', 'Page and topic comparisons', 'Opportunities ranked by relevance'],
  },
];
