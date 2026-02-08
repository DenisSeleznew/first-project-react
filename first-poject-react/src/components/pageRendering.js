import { createElement } from 'react';
import reactLogo from '../assets/react.svg';
import viteLogo from '../../public/vite.svg';

export const renderingHTML = callback => {
	return createElement('div', { key: 'container' }, [
		createElement('div', { key: 'links-container' }, [
			createElement(
				'a',
				{
					key: 'vite-link',
					href: 'https://vite.dev',
					target: '_blank',
				},
				createElement('img', {
					src: viteLogo,
					className: 'logo',
					alt: 'Vite logo',
				}),
			),
			createElement(
				'a',
				{
					key: 'react-link',
					href: 'https://react.dev',
					target: '_blank',
				},
				createElement('img', {
					src: reactLogo,
					className: 'logo react',
					alt: 'React logo',
				}),
			),
		]),
		createElement('h1', { key: 'title' }, 'Vite + React'),
		createElement(
			'div',
			{
				key: 'card',
				className: 'card',
			},
			createElement(
				'p',
				{ key: 'date-text' },
				createElement('code', { key: 'date-code' }, callback),
			),
		),
		createElement(
			'p',
			{
				key: 'docs-text',
				className: 'read-the-docs',
			},
			'Click on the Vite and React logos to learn more',
		),
	]);
};
