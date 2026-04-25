import { mount } from '@vue/test-utils'
import NavigationComponent from '../NavigationComponent.vue'
import { describe, it, expect } from 'vitest'

describe('NavigationComponent', () => {
  it('pokaz_segmentov', () => {
    const wrapper = mount(NavigationComponent, {
      props: {
        results: [null, true, false],
      },
    })

    const segments = wrapper.findAll('.segment')
    expect(segments.length).toBe(3)
  })

  it('cveta_otvetov', () => {
    const wrapper = mount(NavigationComponent, {
      props: {
        results: [null, true, false],
      },
    })

    const segments = wrapper.findAll('.segment')

    expect(segments[0]!.attributes('style')).toContain('transparent')
    expect(segments[1]!.attributes('style')).toContain('rgb')
  })

  it('markers', () => {
    const wrapper = mount(NavigationComponent, {
      props: {
        results: [null, true, false],
      },
    })

    const markers = wrapper.findAll('.mrr')

    expect(markers.length).toBe(4)
  })
})
