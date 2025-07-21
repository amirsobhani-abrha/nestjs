// This file contains intentional errors for testing PaaS build failures

import { SomeClass } from './does-not-exist';
import { AnotherClass } from 'non-existent-package';

export class BrokenClass {
  // Missing type annotation and syntax errors
  constructor(param1, param2 {  // Missing closing parenthesis
    this.value = param1.nonExistentProperty.anotherProperty;
  }

  // Method with syntax errors
  brokenMethod(): void {
    const obj = {
      prop1: 'value1'
      prop2: 'value2'  // Missing comma
    };
    
    // Accessing undefined methods
    obj.nonExistentMethod();
    
    // Invalid syntax
    return obj.prop1.;
  }
  
  // Missing method body
  incompleteMethod(): string
} 