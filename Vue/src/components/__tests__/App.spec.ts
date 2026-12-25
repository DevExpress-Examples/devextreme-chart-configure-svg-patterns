import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import App from '../../App.vue';
import router from '../../router';

describe('App', () => {
  it('renders the chart with patterned bars', async() => {
    vi.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockReturnValue('data:,');
    router.push('/');
    await router.isReady();

    const wrapper = mount(App, { attachTo: document.body, global: { plugins: [router] } });
    const bars = wrapper.findAll('.dxc-chart .dxc-series rect');

    expect(bars.map((bar) => bar.attributes('fill'))).toEqual([
      'url(#Gradient1)',
      'url(#Gradient2)',
      'url(#Gradient3)',
      'url(#Pattern1)',
      'url(#PointImage)',
      'url(#TriangleSvg)',
    ]);
    wrapper.unmount();
  });
});
