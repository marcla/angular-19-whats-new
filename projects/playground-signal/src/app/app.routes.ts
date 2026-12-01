import { Routes } from '@angular/router';

/**
 * Le route seguono l'ordine delle sezioni di slides.org.
 * Il menu dell'app viene generato automaticamente da questo array.
 */
export const routes: Routes = [
  {
    path: 'standalone-components',
    title: 'Standalone Components',
    loadComponent: () =>
      import('./features/standalone-components/standalone-components.component').then(
        (c) => c.StandaloneComponentsComponent
      ),
  },
  {
    path: 'directive-composition',
    title: 'Directive Composition Api',
    loadComponent: () =>
      import('./features/directive-composition/directive-composition.component').then(
        (c) => c.DirectiveCompositionComponent
      ),
  },
  {
    path: 'lazy-loading',
    title: 'Lazy-loading Components',
    loadComponent: () => import('./features/lazy-loading/lazy-loading.component').then((c) => c.LazyLoadingComponent),
  },
  {
    path: 'lifecycle-hooks',
    title: 'Lifecycle Hooks',
    loadComponent: () =>
      import('./features/lifecycle-hooks/lifecycle-hooks.component').then((c) => c.LifecycleHooksComponent),
  },
  {
    path: 'content-projection',
    title: 'Content Projection',
    loadComponent: () =>
      import('./features/content-projection/content-projection.component').then((c) => c.ContentProjectionComponent),
  },
  {
    path: 'deferred',
    title: 'Deferred Loading',
    loadComponent: () => import('./features/deferred/deferred.component').then((c) => c.DeferredComponent),
  },
  {
    path: 'let-syntax',
    title: '@let',
    loadComponent: () => import('./features/let-syntax/let-syntax.component').then((c) => c.LetSyntaxComponent),
  },
  {
    path: 'template-literals',
    title: 'Template Literals',
    loadComponent: () =>
      import('./features/template-literals/template-literals.component').then((c) => c.TemplateLiteralsComponent),
  },
  {
    path: 'signal',
    title: 'signal()',
    loadComponent: () => import('./features/signal/page-signal.component').then((c) => c.PageSignalComponent),
  },
  {
    path: 'input-signal',
    title: 'Custom Event (Input & Output)',
    loadComponent: () => import('./features/input-signal/input-signal.component').then((c) => c.InputSignalComponent),
  },
  {
    path: 'model-inputs',
    title: 'Model Inputs',
    loadComponent: () => import('./features/model-inputs/model-inputs.component').then((c) => c.ModelInputsComponent),
  },
  {
    path: 'view-queries',
    title: 'View queries',
    loadComponent: () => import('./features/view-queries/view-queries.component').then((c) => c.ViewQueriesComponent),
  },
  {
    path: 'content-queries',
    title: 'Content Queries',
    loadComponent: () =>
      import('./features/content-queries/content-queries.component').then((c) => c.ContentQueriesComponent),
  },
  {
    path: 'linked-signal',
    title: 'Linked Signal',
    loadComponent: () =>
      import('./features/linked-signal/linked-signal.component').then((c) => c.LinkedSignalComponent),
  },
  {
    path: 'http-resource',
    title: 'Http Resource',
    loadComponent: () =>
      import('./features/http-resource/http-resource.component').then((c) => c.HttpResourceComponent),
  },
];
