/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface NavItem {
  title: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  desc: string;
  image: string;
  details: string[];
}

export interface TrustItem {
  id: string;
  title: string;
  subtitle: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  image: string;
  year: string;
  location: string;
}

export interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix: string;
}

export interface ReasonItem {
  id: string;
  title: string;
  desc: string;
  number: string;
}

export interface StepItem {
  step: string;
  title: string;
  desc: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  position: string;
  company: string;
  text: string;
  rating: number;
}
