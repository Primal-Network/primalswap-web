# Primex UIkit

[![Version](https://img.shields.io/npm/v/@prx/uikit)](https://www.npmjs.com/package/@prx/uikit) [![Size](https://img.shields.io/bundlephobia/min/@prx/uikit)](https://www.npmjs.com/package/@prx/uikit)

Primex UIkit is a set of React components and hooks used to build pages on Primex's apps. It also contains a theme file for dark and light mode.

## Install

`yarn add @prx/uikit`

***Note**: In case you want to use the older version of the Primex UIkit, you should install @prx-libs/uikit, instead, but we recommend using the latest version of the UIkit.*


## Setup

### Theme

Before using PRX UIkit, you need to provide the theme file to styled-component.

```
import { ThemeProvider } from 'styled-components'
import { light, dark } from '@prx/uikit'
...
<ThemeProvider theme={isDark}>...</ThemeProvider>
```

### Reset

A reset CSS is available as a global styled component.

```
import { ResetCSS } from '@prx/uikit'
...
<ResetCSS />
```

### Types

This project is built with Typescript and export all the relevant types.

## How to use the UIkit

If you want to use components from the UIkit, check the [Storybook documentation](https://prx.github.io/pancake-uikit/)
