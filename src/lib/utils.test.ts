import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveLocalized, resolveLocalizedList, formatTimelineSpan, filterProjects } from './utils';
import { Project } from '../types';

test('resolveLocalized handles en and id with graceful fallback', () => {
  const content = { en: 'Hello World', id: 'Halo Dunia' };
  assert.equal(resolveLocalized(content, 'en'), 'Hello World');
  assert.equal(resolveLocalized(content, 'id'), 'Halo Dunia');
  assert.equal(resolveLocalized({ en: 'Only English', id: '' }, 'id'), 'Only English');
  assert.equal(resolveLocalized(undefined, 'en'), '');
});

test('resolveLocalizedList resolves arrays per language', () => {
  const list = {
    en: ['Item 1', 'Item 2'],
    id: ['Butir 1', 'Butir 2']
  };
  assert.deepEqual(resolveLocalizedList(list, 'en'), ['Item 1', 'Item 2']);
  assert.deepEqual(resolveLocalizedList(list, 'id'), ['Butir 1', 'Butir 2']);
  assert.deepEqual(resolveLocalizedList(undefined, 'en'), []);
});

test('formatTimelineSpan formats ranges and handles ongoing status', () => {
  assert.equal(formatTimelineSpan('2022', null, 'Present'), '2022 — Present');
  assert.equal(formatTimelineSpan('2020', '2024', 'Present'), '2020 — 2024');
  assert.equal(formatTimelineSpan('2024', '2024', 'Present'), '2024');
  assert.equal(formatTimelineSpan('Present', null, 'Present'), 'Present');
  assert.equal(formatTimelineSpan('present', null, 'Sekarang'), 'Sekarang');
  assert.equal(formatTimelineSpan('', null, 'Present'), '');
  assert.equal(formatTimelineSpan('', '', 'Present'), '');
});

test('filterProjects correctly returns all or filtered subset', () => {
  const sampleProjects: Project[] = [
    {
      id: 'p1',
      title: 'Velora',
      category: { en: 'Personal Finance', id: 'Keuangan' },
      platform: 'Android',
      shortDescription: { en: '', id: '' },
      technologies: ['Kotlin'],
      status: { en: 'Active', id: 'Aktif' },
      thumbnail: '',
      featured: true,
      details: {
        overview: { en: '', id: '' },
        features: { en: [], id: [] }
      }
    },
    {
      id: 'p2',
      title: 'Web App',
      category: { en: 'Management', id: 'Manajemen' },
      platform: 'Web Application',
      shortDescription: { en: '', id: '' },
      technologies: ['React'],
      status: { en: 'Active', id: 'Aktif' },
      thumbnail: '',
      featured: false,
      details: {
        overview: { en: '', id: '' },
        features: { en: [], id: [] }
      }
    }
  ];

  assert.equal(filterProjects(sampleProjects, 'all', 'en').length, 2);
  assert.equal(filterProjects(sampleProjects, 'android', 'en').length, 1);
  assert.equal(filterProjects(sampleProjects, 'android', 'en')[0].id, 'p1');
  assert.equal(filterProjects(sampleProjects, 'web', 'en').length, 1);
});

