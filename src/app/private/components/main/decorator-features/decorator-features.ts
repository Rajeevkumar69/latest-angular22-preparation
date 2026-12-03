import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
     imports: [CommonModule],
     selector: 'app-decorator-features',
     templateUrl: './decorator-features.html',
     styleUrl: './decorator-features.scss',
})
export class DecoratorFeaturesComponent {
     public definition = `A decorator is a TypeScript feature that adds extra information (metadata) to a class, property, method or parameter without changing its actual business logic.`;
     public realExample = `Imagine you work in a company. Your employee ID card contains your name, designation and department. You are the actual employee, while the ID card provides additional information about you. Similarly, decorators provide additional information to Angular about how your classes and members should behave.`;
     public decoratorTypes = [
          {
               title: 'Class Decorators',
               type: 'Class',
               color: 'primary',
               description: 'Used to provide metadata to an entire class.',
               examples: '@Component, @Injectable, @Directive, @Pipe',
               code: `@Component({
  selector: 'app-home',
  template: '<h1>Home</h1>'
})
export class HomeComponent {}`
          },
          {
               title: 'Property Decorators',
               type: 'Property',
               color: 'success',
               description: 'Used to provide metadata to a class property.',
               examples: '@Input, @Output, @ViewChild',
               code: `@Input() username = '';

@ViewChild('myElement')
myElement!: ElementRef;`
          },
          {
               title: 'Method Decorators',
               type: 'Method',
               color: 'warning',
               description: 'Used to provide metadata or modify the behavior of a method.',
               examples: '@HostListener',
               code: `@HostListener('click')
onClick() {
  console.log('Clicked');
}`
          },
          {
               title: 'Parameter Decorators',
               type: 'Parameter',
               color: 'info',
               description: 'Used to provide information about constructor or method parameters.',
               examples: '@Inject',
               code: `constructor(
  @Inject('API_URL')
  private apiUrl: string
) {}`
          }
     ];

     public commonDecorators = [
          { name: '@Component', purpose: 'Defines an Angular component.' },
          { name: '@Injectable', purpose: 'Marks a class for dependency injection.' },
          { name: '@Directive', purpose: 'Defines a custom directive.' },
          { name: '@Pipe', purpose: 'Defines a custom pipe.' },
          { name: '@Input', purpose: 'Receives data from a parent component.' },
          { name: '@Output', purpose: 'Emits events to a parent component.' },
          { name: '@ViewChild', purpose: 'Accesses a child component or view element.' },
          { name: '@HostListener', purpose: 'Listens to host element events.' },
          { name: '@Inject', purpose: 'Specifies a dependency injection token.' }
     ];

     public interviewQuestions = [
          {
               question: 'What is a decorator?',
               answer: 'A decorator is a TypeScript feature used to add metadata to a class or its members. Angular uses this metadata to configure its features.'
          },
          {
               question: 'Are decorators provided by Angular or TypeScript?',
               answer: 'Decorators are a TypeScript language feature. Angular provides framework-specific decorators such as Component and Injectable.'
          },
          {
               question: 'Why do we use decorators?',
               answer: 'We use decorators to provide metadata so Angular knows how to create, configure and manage application features.'
          }
     ];
}