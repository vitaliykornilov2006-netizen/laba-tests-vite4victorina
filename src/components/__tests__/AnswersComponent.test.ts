import { mount } from '@vue/test-utils'
import AnswersComponent from '../AnswersComponent.vue'
import { describe, it, expect } from 'vitest'

describe('AnswersComponent', () => {
  const props = {
    answers: ['/1.jpg', '/2.jpg', '/3.jpg', '/4.jpg'],
    correct: 2,
  }

  it('answers_otobrawenie', () => {
    const wrapper = mount(AnswersComponent, {
      props,
    })

    const images = wrapper.findAll('.answers img')

    expect(images.length).toBe(4)
  })

  it('pereda4a_po_click_true', async () => {
    const wrapper = mount(AnswersComponent, {
      props,
    })

    const imgs = wrapper.findAll('.answers img')

    await imgs[2]!.trigger('click')

    expect(wrapper.emitted('answered')).toBeTruthy()
    expect(wrapper.emitted('answered')?.[0]).toEqual([true])
  })

  it('pereda4a_po_click_false', async () => {
    const wrapper = mount(AnswersComponent, {
      props,
    })

    const imgs = wrapper.findAll('.answers img')

    await imgs[1]!.trigger('click')

    expect(wrapper.emitted('answered')?.[0]).toEqual([false])
  })

  it('po9vlenie_nextbutton', async () => {
    const wrapper = mount(AnswersComponent, {
      props,
    })

    await wrapper.findAll('.answers img')[0]!.trigger('click')

    expect(wrapper.find('.next-btn').classes()).toContain('visible')
  })

  it('perexod_k_next', async () => {
    const wrapper = mount(AnswersComponent, {
      props,
    })

    await wrapper.findAll('.answers img')[0]!.trigger('click')

    await wrapper.find('.next-btn').trigger('click')

    expect(wrapper.emitted('next-question')).toBeTruthy()
  })

  it('nelz9_dvawdi', async () => {
    const wrapper = mount(AnswersComponent, {
      props,
    })

    const imgs = wrapper.findAll('.answers img')

    await imgs[0]!.trigger('click')
    await imgs[1]!.trigger('click')

    expect(wrapper.emitted('answered')?.length).toBe(1)
  })
})
