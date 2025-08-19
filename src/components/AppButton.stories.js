import AppButton from './AppButton.vue'

export default {
  title: 'Components/AppButton',
  component: AppButton,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
**AppButton** to prosty przycisk z możliwością przekazania:
- \`onClick\` – funkcja wywoływana po kliknięciu
- \`default slot\` – zawartość przycisku (np. tekst, ikona, dowolny HTML)

Przycisk ma wbudowane style (Tailwind) i efekt hover.
        `,
      },
    },
  },
  argTypes: {
    onClick: {
      description: 'Funkcja wywoływana po kliknięciu przycisku',
      action: 'clicked',
      table: {
        category: 'Events',
      },
    },
    default: {
      description: 'Slot domyślny – zawartość przycisku (tekst, ikona, itp.)',
      control: 'text',
      table: {
        category: 'Slots',
      },
    },
  },
}

const Template = (args) => ({
  components: { AppButton },
  setup() {
    return { args }
  },
  template: '<AppButton v-bind="args">{{ args.default }}</AppButton>',
})

export const Default = Template.bind({})
Default.args = {
  default: 'Kliknij mnie',
}
Default.parameters = {
  docs: {
    description: {
      story: 'Podstawowy przycisk z tekstem w slocie.',
    },
  },
}

export const WithIcon = (args) => ({
  components: { AppButton },
  setup() {
    return { args }
  },
  template: `
    <AppButton v-bind="args">
      <svg xmlns="http://www.w3.org/2000/svg" 
           fill="none" viewBox="0 0 24 24" 
           stroke-width="1.5" stroke="currentColor" 
           class="w-5 h-5 mr-2">
        <path stroke-linecap="round" stroke-linejoin="round" 
              d="M12 4.5v15m7.5-7.5h-15" />
      </svg>
      <span>Dodaj</span>
    </AppButton>
  `,
})
WithIcon.parameters = {
  docs: {
    description: {
      story: 'Przycisk z ikoną SVG i tekstem w slocie.',
    },
  },
}
