import { describe, it, expect } from 'vitest';

import { mount } from '@vue/test-utils';
import Content from '../HomeContent.vue';

HTMLCanvasElement.prototype.toDataURL = () => 'data:,';

describe('Content', () => {
  it('renders properly', () => {
    const wrapper = mount(Content, { props: { text: 'count' } });
    expect(wrapper.find('.dx-widget').exists()).toBe(true);
  });
});
