import QuestionComponent from '../QuestionComponent.vue'

import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'

describe('QuestionComponent', () => {
  it('question_otobrawenie', () => {
    const wrapper = mount(QuestionComponent, {
      props: {
        question: 'вопрос есть???',
      },
    })
    expect(wrapper.text()).toContain('вопрос есть???')
  })

  it('perenos', () => {
    const wrapper = mount(QuestionComponent, {
      props: {
        question: 'Строка1 Строка2',
      },
    })
    expect(wrapper.text()).toContain('Строка1')
    expect(wrapper.text()).toContain('Строка2')
  })
})
