import { PlopTypes } from '@turbo/gen';
import { capitalize } from '../../packages/utils/src/capitalize';

export default function generator(plop: PlopTypes.NodePlopAPI): void {
  plop.setHelper('getClassName', (hasVariant: boolean, hasSize: boolean, componentName: string) => {
    const className = ['className'];

    if (hasVariant) {
      className.push(componentName + 'Variants({variant: variant, size: size})');
    }

    return `{cn(${className.join(', ')})}`;
  });

  plop.setHelper('getComponentProps', (hasChildren: boolean, hasVariant: boolean) => {
    const props = ['className', 'ref'];

    if (hasVariant) {
      props.push('variant', 'size');
    }

    if (hasChildren) {
      props.push('children');
    }

    props.push('...props');

    return `{${props.join(', ')}}`;
  });

  plop.setHelper('getComponentType', (hasChildren: boolean, hasVariant: boolean, htmlElement: string, componentName: string) => {
    const componentPropsType = capitalize(componentName) + 'PropsType';
    const componentVariants = capitalize(componentName) + 'Variants';

    if (hasChildren && hasVariant) {
      return `ComponentPropsWithChildren<'${htmlElement}', ${componentVariants} & ${componentPropsType}>`;
    }
    if (hasChildren) {
      return `ComponentPropsWithChildren<'${htmlElement}', ${componentPropsType}>`;
    }
    if (hasVariant) {
      return `ComponentPropsWithoutChildren<'${htmlElement}', ${componentVariants} & ${componentPropsType}>`;
    }

    return `ComponentPropsWithoutChildren<'${htmlElement}', ${componentPropsType}>`;
  });

  plop.setHelper('getName', (componentName: string) => {
    if (!componentName) return componentName;
    if (!componentName.includes('-')) return componentName;

    return componentName
      .split('-')
      .map((part, index) => (index === 0 ? part : part.charAt(0).toUpperCase() + part.slice(1)))
      .join('');
  });

  // Returns the last path segment, e.g. "loaders/spinner" -> "spinner"
  plop.setHelper('getBaseName', (input: string) => {
    if (!input) return input;
    const parts = input.split('/');
    return parts[parts.length - 1];
  });

  // Computes the correct relative path to src/types from src/components/<componentName>/index.tsx
  // For depth 1 (e.g., button): ../../types/component-prop-types
  // For depth 2 (e.g., loaders/spinner): ../../../types/component-prop-types
  plop.setHelper('getTypesImportPath', (componentName: string) => {
    const depth = componentName ? componentName.split('/').length : 1;
    const parentDirectories = Array(depth + 1)
      .fill('..')
      .join('/');
    return `${parentDirectories}/types/component-prop-types`;
  });

  plop.setGenerator('component', {
    description: 'Creates a new ui component and the associated storybook files',
    prompts: [
      {
        type: 'input',
        name: 'componentName',
        message:
          'What is the component name? (Ex: submit-button, modal etc.). For nested components, include the path. Ex: loaders/spinner ',
        validate: (input: string) => {
          if (input.includes('.')) {
            return 'component name cannot include an extension';
          }
          if (input.includes(' ')) {
            return 'component name cannot include spaces';
          }
          if (!input) {
            return 'component name is required';
          }
          return true;
        },
      },
      {
        type: 'input',
        name: 'htmlElement',
        message: 'What should be the html element of the new component? This will be the root element of the component.',
      },
      {
        type: 'confirm',
        name: 'stateful',
        message: 'Should the component be stateful?',
      },
      {
        type: 'confirm',
        name: 'hasVariant',
        message: 'Should the component have variants?',
      },
      {
        type: 'confirm',
        name: 'hasChildren',
        message: 'Should the component have children?',
      },
    ],
    actions: [
      {
        type: 'add',
        path: '{{ turbo.paths.root }}/packages/ui-kit/src/components/{{ componentName }}/index.tsx',
        templateFile: 'templates/ui-component.hbs',
      },
      {
        type: 'add',
        path: '{{ turbo.paths.root }}/packages/storybook/src/stories/{{ componentName }}/{{ pascalCase (getBaseName componentName) }}.stories.ts',
        templateFile: 'templates/ui-component-story.hbs',
      },
    ],
  });
}
