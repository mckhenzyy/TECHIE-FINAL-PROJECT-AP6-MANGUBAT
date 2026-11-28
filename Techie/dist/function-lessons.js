// Techie's own concise explanations and examples, informed by W3Schools and MDN.
// Three slides per chapter preserve existing progress keys in Supabase.
const w3='https://www.w3schools.com/js/';
const mdn='https://developer.mozilla.org/en-US/docs/';
const page=(title,text,extra={})=>({title,text,...extra});
export const functionLessons=[
{
  goal:'Define and call a named function, pass an argument, and use its return value.',
  reference:w3+'js_function_intro.asp',
  slides:[
    page('Understand','A function groups instructions for a task so you can reuse them. A declaration gives that function a name. Defining it creates the function; calling it runs its body.',{
      syntax:'function functionName(parameter) {\n  // Instructions go here\n  return result;\n}',
      bullets:['function introduces the declaration; functionName identifies it.','A parameter is a placeholder in the definition. An argument is the value supplied in a call.','The braces contain the body. return ends that call and sends a value back.'],
      keyPoint:'Define once, then call the same function with different arguments.'
    }),
    page('Example','Follow greet("Alex") from input to output. The code below is the same example you can edit in the playground.',{
      workedExample:true,output:'Hello, Alex!',
      steps:['The call supplies "Alex", so the parameter name receives that string.','The expression combines "Hello, ", the name, and "!".','return gives the greeting to the caller. console.log displays that returned value.'],
      keyPoint:'greet refers to the function; greet("Alex") calls it.'
    }),
    page('Remember','Use a declaration for a named task you want to reuse, such as calculating a score or formatting a greeting.',{
      bullets:['An ordinary declaration can be called earlier in the same scope because the function is initialized before that scope executes.','A function that reaches the end without return produces undefined.','console.log displays a value; it does not replace returning a value to the caller.'],
      check:{question:'What changes when you call greet("Mia")?',answer:'The argument changes, so name becomes "Mia" and the returned greeting is "Hello, Mia!". The function definition stays the same.'},
      keyPoint:'Parameters receive inputs. Return values let the rest of your program use the result.'
    })
  ]
},
{
  goal:'Store a function in a variable and call it after initialization.',
  reference:w3+'js_function_expressions.asp',
  slides:[
    page('Understand','A function expression creates a function as a value. You can assign that value to a variable, store it in an object, or pass it to another function.',{
      syntax:'const operation = function (parameter) {\n  return result;\n};',
      bullets:['operation is the variable used to access the function.','The expression may be anonymous or have its own function name.','Call the stored function with parentheses: operation(argument).'],
      keyPoint:'Functions are values, so a variable can hold a reference to one.'
    }),
    page('Example','double holds a function that multiplies its input by two. It is called only after the assignment has run.',{
      workedExample:true,output:'12',
      steps:['The expression creates a function and assigns it to double.','double(6) passes 6 into the number parameter.','The function returns 6 × 2, so console.log receives 12.'],
      keyPoint:'The variable name provides the access point for calling this function.'
    }),
    page('Remember','Function expressions are useful when behavior is supplied as data, including callbacks and configurable operations.',{
      bullets:['Do not call a const-assigned function before its variable is initialized; that access causes a ReferenceError.','A named expression can use its internal name for recursion and clearer debugging.','Assigning the function does not automatically run its body.'],
      check:{question:'What does double(8) return?',answer:'16. The same function is reused, with 8 as the new argument.'},
      keyPoint:'A declaration and a const-assigned expression differ in when their function can be accessed.'
    })
  ]
},
{
  goal:'Write an arrow expression and distinguish implicit returns from block bodies.',
  reference:w3+'js_arrow_function.asp',
  slides:[
    page('Understand','An arrow function is a compact function expression using =>. A single-expression body returns that expression automatically. A body inside braces needs an explicit return when you want to return a result.',{
      syntax:'const square = n => n * n;\nconst add = (a, b) => { return a + b; };',
      bullets:['One simple parameter can omit parentheses; zero or multiple parameters need them.','An expression body can omit both braces and return.','To implicitly return an object literal, wrap the literal in parentheses.'],
      keyPoint:'Shorter syntax does not mean every arrow function returns automatically.'
    }),
    page('Example','The example demonstrates two implicit returns: a number from square, then an object from describe.',{
      workedExample:true,output:'25\n{"name":"Mia"}',
      steps:['square(5) evaluates 5 × 5 and returns 25.','describe("Mia") returns an object with a name property.','The parentheses around ({ name: name }) make the braces an object expression rather than a function block.'],
      keyPoint:'Use n => n * n for an expression; use n => { return n * n; } for a block.'
    }),
    page('Remember','Arrows work well for small calculations and array callbacks. They capture this from their surrounding context instead of creating their own this.',{
      bullets:['An arrow cannot be used as a constructor with new.','It does not create its own arguments object; use rest parameters when needed.','Use an ordinary method when this should refer to the object receiving the method call.'],
      check:{question:'Does n => { n * n; } return the square?',answer:'No. Its block body has no return statement, so the result is undefined.'},
      keyPoint:'Choose arrows for concise behavior, not for receiver-dependent methods or constructors.'
    })
  ]
},
{
  goal:'Recognize an unnamed function expression and use it for a one-off operation.',
  reference:w3+'js_function_expressions.asp',
  slides:[
    page('Understand','An anonymous function has no explicit function name in its definition. It is often written directly where a function value is needed, such as a callback argument.',{
      syntax:'const calculate = function (value) {\n  return value + 1;\n};',
      bullets:['The expression above has no function name after function. calculate is the variable holding it.','Anonymous describes naming; it does not mean the function has no parameters or return value.','A function can be both anonymous and a callback.'],
      keyPoint:'An anonymous function still has a normal body, inputs, and return behavior.'
    }),
    page('Example','map calls the unnamed function once for each name, using its return values to build a new array.',{
      workedExample:true,output:'[4,3]',
      steps:['For "Alex", the callback returns its length, 4.','For "Mia", it returns 3.','map returns [4, 3], which is assigned to lengths. The original names array is not replaced by these numbers.'],
      keyPoint:'The receiving function controls when it invokes the anonymous callback.'
    }),
    page('Remember','Use an inline anonymous function for short behavior that is only needed in one place. Give reusable or complex behavior a clear name.',{
      bullets:['An unnamed ordinary function belongs in an expression position; a standalone function declaration normally needs a name.','A variable assignment can give the function an inferred display name in developer tools.','Anonymous functions are not automatically asynchronous.'],
      check:{question:'What changes if the callback returns name.toUpperCase()?',answer:'map produces ["ALEX", "MIA"] instead of name lengths.'},
      keyPoint:'Keep inline behavior short enough that the surrounding operation is easy to follow.'
    })
  ]
},
{
  goal:'Pass a function as an argument and explain who invokes it.',
  reference:w3+'js_callback.asp',
  slides:[
    page('Understand','A callback is a function passed to another function for that function to invoke. This lets the caller supply what should happen at a particular step.',{
      syntax:'function process(value, callback) {\n  callback(value);\n}\nprocess("Ready", message => console.log(message));',
      bullets:['The callback parameter receives a function reference.','The receiving function chooses when and how to call it.','Callbacks may run immediately, as in map, or later, as in a timer.'],
      keyPoint:'Being a callback does not automatically make a function asynchronous.'
    }),
    page('Example','welcome builds a message, then gives that message to the callback supplied by its caller.',{
      workedExample:true,output:'Welcome, Alex',
      steps:['"Alex" becomes name; the arrow function becomes callback.','welcome calls callback with "Welcome, Alex".','The arrow receives that text as message and logs it. This example runs synchronously.'],
      keyPoint:'The caller supplies behavior; welcome invokes that behavior.'
    }),
    page('Remember','Callbacks support array operations, event handlers, and work that finishes later. Pass a function reference when the receiver should control execution.',{
      bullets:['run(notify) passes notify; run(notify()) calls it immediately and passes its return value.','A callback can be named, anonymous, or an arrow.','For asynchronous callbacks, code written after registration may run before the callback.'],
      check:{question:'Why pass notify instead of notify()?',answer:'notify is the function itself. notify() runs now, so its result may not be a callable callback.'},
      keyPoint:'Pass the function when you want the receiver to call it.'
    })
  ]
},
{
  goal:'Recognize a function that accepts or returns functions and explain its closure.',
  reference:mdn+'Glossary/First-class_Function',
  slides:[
    page('Understand','A higher-order function receives a function, returns a function, or does both. It lets you reuse a pattern of behavior while changing one part of the work.',{
      syntax:'function makeMultiplier(factor) {\n  return number => number * factor;\n}',
      bullets:['map, filter, and reduce accept callback functions.','A returned function can retain access to its enclosing variables through a closure.','The higher-order function and its returned function are separate calls.'],
      keyPoint:'Functions can be inputs and outputs, just like other values.'
    }),
    page('Example','multiplier configures a calculation. Its returned arrow performs that calculation when called later.',{
      workedExample:true,output:'21',
      steps:['multiplier(3) returns a new function that remembers factor = 3.','That function is stored in triple.','triple(7) receives number = 7 and returns 7 × 3 = 21.'],
      keyPoint:'The closure retains access to factor after the outer call has finished.'
    }),
    page('Remember','Higher-order functions are useful for reusable transformations, validators, and wrappers. Keep the expected callback or returned interface clear.',{
      bullets:['Returning a function is different from calling it and returning its result.','Each call can create a function with its own captured values.','Closures retain access to variables, not necessarily frozen snapshots of mutable data.'],
      check:{question:'How do you create a function that multiplies by ten?',answer:'const timesTen = multiplier(10); Then call timesTen(value) to perform the multiplication.'},
      keyPoint:'Separate configuring the behavior from executing the configured behavior.'
    })
  ]
},
{
  goal:'Supply fallback inputs and identify exactly when a default is used.',
  reference:mdn+'Web/JavaScript/Reference/Functions/Default_parameters',
  slides:[
    page('Understand','A default parameter provides a fallback when an argument is missing or explicitly undefined. Write its value in the function parameter list.',{
      syntax:'function greet(name = "Student") {\n  return "Hello, " + name;\n}',
      bullets:['greet() uses the default.','greet(undefined) also uses the default.','greet("Mia") uses the provided string instead.'],
      keyPoint:'A default applies to missing or undefined inputs, not every falsy input.'
    }),
    page('Example','The same function handles an unnamed visitor and a named student without an extra if statement.',{
      workedExample:true,output:'Hello, Student\nHello, Mia',
      steps:['The first call supplies no argument, so name becomes "Student".','The second call supplies "Mia", which replaces the fallback.','Each call returns its own greeting string.'],
      keyPoint:'Defaults are evaluated for each call that needs them.'
    }),
    page('Remember','Defaults are useful for optional labels, settings, and input values. They are not a replacement for validating user input.',{
      bullets:['null, false, 0, and "" do not activate a parameter default.','Later defaults can use earlier parameters: function label(name, text = name) {}.','Prefer predictable defaults; a default expression is evaluated when the call uses it.'],
      check:{question:'Will greet(null) use "Student"?',answer:'No. null is a supplied value; this function concatenates it into "Hello, null".'},
      keyPoint:'Missing input and intentionally supplied empty values are different cases.'
    })
  ]
},
{
  goal:'Collect a variable number of arguments into an array.',
  reference:mdn+'Web/JavaScript/Reference/Functions/rest_parameters',
  slides:[
    page('Understand','A rest parameter collects the remaining arguments into a real array. Put three dots before its name in the parameter list.',{
      syntax:'function collect(label, ...values) {\n  return values;\n}',
      bullets:['The first argument above belongs to label; all remaining arguments become values.','Only one rest parameter is allowed, and it must be last.','If no arguments remain, the rest array is empty.'],
      keyPoint:'Rest collects arguments so the function can process any number of them.'
    }),
    page('Example','total receives three separate arguments, gathers them into scores, then adds the array values with reduce.',{
      workedExample:true,output:'12',
      steps:['total(3, 4, 5) creates scores = [3, 4, 5].','reduce starts with sum = 0 and adds each score: 3, then 7, then 12.','return sends the final total back to console.log.'],
      keyPoint:'The rest array supports ordinary array methods such as map, filter, and reduce.'
    }),
    page('Remember','Use rest when the number of inputs is not fixed. It differs from spread even though both use three dots.',{
      bullets:['Rest in a parameter list collects values: function total(...scores) {}.','Spread at a call site expands values: total(...scores).','The initial 0 in reduce makes total() return 0 for an empty rest array.'],
      check:{question:'What array does collect("Scores", 4, 5) return?',answer:'[4, 5]. The first argument is assigned to label, so it is not part of values.'},
      keyPoint:'Read the position of ... to tell collecting from expanding.'
    })
  ]
},
{
  goal:'Read an immediately invoked function expression and explain its local scope.',
  reference:w3+'js_function_iife.asp',
  slides:[
    page('Understand','An immediately invoked function expression, or IIFE, is defined and called in one expression. Parentheses commonly make the function an expression; the final parentheses invoke it.',{
      syntax:'(function () {\n  // Run this setup now\n})();',
      bullets:['The function expression creates the function.','The final () performs the call immediately.','Variables declared inside remain in that function scope unless exposed.'],
      keyPoint:'The function runs because of the invocation parentheses, not simply because it is anonymous.'
    }),
    page('Example','The IIFE creates a temporary message and logs it as soon as the expression is evaluated.',{
      workedExample:true,output:'Ready to learn!',
      steps:['JavaScript evaluates the parenthesized function expression.','The following () immediately calls it.','message exists inside this invocation; it is not a global variable.'],
      keyPoint:'An IIFE can return a value too: const result = (function () { return 5; })();'
    }),
    page('Remember','IIFEs are useful for one-time setup and keeping temporary variables local. Modules and block-scoped declarations also provide modern ways to organize scope.',{
      bullets:['Without the invocation parentheses, you have a function value rather than an immediate call.','An IIFE does not need to be anonymous.','Put a semicolon between a preceding expression and an IIFE so the parser cannot join them unintentionally.'],
      check:{question:'What does const answer = (() => 42)(); store?',answer:'The number 42, because the arrow expression is called immediately and its result is assigned.'},
      keyPoint:'Use immediate invocation when initialization should happen at evaluation time.'
    })
  ]
},
{
  goal:'Create a generator and use next, value, and done to follow its execution.',
  reference:mdn+'Web/JavaScript/Reference/Statements/function*',
  slides:[
    page('Understand','A generator function uses function* and can pause at yield. Calling it creates a generator object. Its body starts or resumes when you request the next result.',{
      syntax:'function* items() {\n  yield "first";\n  yield "second";\n}\nconst iterator = items();',
      bullets:['yield produces a value and pauses the function.','iterator.next() resumes execution until the next yield or completion.','Each next call returns an object with value and done properties.'],
      keyPoint:'Creating the iterator is different from executing the generator body.'
    }),
    page('Example','The chapters generator yields two titles in order. The example asks for one result at a time.',{
      workedExample:true,output:'{"value":"Declaration","done":false}\n{"value":"Expression","done":false}',
      steps:['chapters() creates the generator object assigned to lesson.','The first next() reaches the first yield and produces "Declaration".','The second next() resumes and yields "Expression". A third next() would finish with value undefined and done true.'],
      keyPoint:'done is false for a yielded value, even if it happens to be the last yield.'
    }),
    page('Remember','Generators can produce sequences on demand. They are iterable, so for...of and spread can consume their yielded values.',{
      bullets:['A return ends the generator; its return value is not another yielded item consumed by for...of.','A normal function has no yield-based pause mechanism.','A generator is not automatically asynchronous; async generators are a separate feature.'],
      check:{question:'What does [...chapters()] produce?',answer:'["Declaration", "Expression"]. Spread consumes the yielded values, not the next-result wrapper objects.'},
      keyPoint:'Use generators when values should be produced incrementally.'
    })
  ]
},
{
  goal:'Use async and await while handling promise results and failures.',
  reference:w3+'js_async_await.asp',
  slides:[
    page('Understand','An async function always returns a Promise. await pauses the surrounding async execution until a promise settles; it does not block the whole JavaScript runtime.',{
      syntax:'async function loadValue() {\n  const value = await Promise.resolve(5);\n  return value;\n}',
      bullets:['Returning a normal value fulfills the function\'s promise with that value.','An uncaught error rejects that promise.','await is used inside async functions, or at the top level of an ES module.'],
      keyPoint:'Async changes the return contract: callers receive a promise.'
    }),
    page('Example','getLesson waits for an already-resolved promise, then returns its title. This practice example makes no network request.',{
      workedExample:true,output:'Functions',
      steps:['Promise.resolve("Functions") supplies a fulfilled promise.','await retrieves its fulfillment value and assigns it to title.','getLesson returns a promise fulfilled with that title. The outer await unwraps it before logging.'],
      keyPoint:'The playground runs your code in an async wrapper, so the example can use await.'
    }),
    page('Remember','Async functions make promise-based work easier to read. They are useful for loading records or saving test results, but requests can still fail.',{
      bullets:['Use try/catch around awaited work to handle a rejection.','Calling an async function without awaiting it gives you its promise, not its eventual result.','Independent tasks can be awaited together with Promise.all; sequential awaits are useful when one result depends on another.'],
      check:{question:'What does async function answer() { return 5; } return?',answer:'A promise fulfilled with 5, rather than a bare number.'},
      keyPoint:'Always account for both successful results and rejected promises.'
    })
  ]
},
{
  goal:'Define object behavior with a method and explain this for a method call.',
  reference:w3+'js_object_methods.asp',
  slides:[
    page('Understand','A method is a function-valued property on an object. Method shorthand defines that behavior directly beside the data it uses.',{
      syntax:'const student = {\n  name: "Mia",\n  greet() { return "Hi, " + this.name; }\n};',
      bullets:['name is a data property; greet is a method.','student.greet() invokes the method with student as its receiver.','For this ordinary method call, this refers to student.'],
      keyPoint:'Data and the behavior that uses it can live together in one object.'
    }),
    page('Example','greet reads the name from its receiving object instead of asking for a separate name argument.',{
      workedExample:true,output:'Hi, Mia',
      steps:['The object literal stores name = "Mia" and a greet method.','student.greet() calls greet through that object.','this.name reads student.name, so the returned greeting is "Hi, Mia".'],
      keyPoint:'For ordinary functions, how you call the function determines its this value.'
    }),
    page('Remember','Methods describe actions belonging to an object. Use a method when behavior naturally works with that object\'s properties.',{
      bullets:['Detaching a method, as in const greet = student.greet, does not preserve its original receiver.','Arrow functions capture an outer this, so they are usually unsuitable for methods that need the receiver\'s this.','bind can create a function with a specific this value when a detached callback needs it.'],
      check:{question:'What happens if student.name becomes "Alex" before the call?',answer:'student.greet() returns "Hi, Alex" because the method reads the current property value.'},
      keyPoint:'Keep a method attached to its receiver, or bind it intentionally.'
    })
  ]
},
{
  goal:'Initialize multiple objects with new and a constructor function.',
  reference:w3+'js_object_constructors.asp',
  slides:[
    page('Understand','A constructor function initializes objects of a similar shape. Call it with new. Capitalizing its name is a convention that helps readers recognize its purpose.',{
      syntax:'function Student(name) {\n  this.name = name;\n}\nconst student = new Student("Alex");',
      bullets:['new creates an object and links it to Student.prototype.','The constructor runs with this set to the new object.','Assigning this.name gives that object its own name property.'],
      keyPoint:'One constructor can initialize many separate instances.'
    }),
    page('Example','The example initializes alex, reads its property, and checks its relationship to the constructor.',{
      workedExample:true,output:'Alex\ntrue',
      steps:['new Student("Alex") creates and initializes a Student instance.','alex.name reads the name property assigned by the constructor.','alex instanceof Student is true because Student.prototype is in its prototype chain.'],
      keyPoint:'new Student("Mia") would create a separate instance with its own name.'
    }),
    page('Remember','Use constructors when objects share a shape and prototype behavior. Put reusable methods on the prototype rather than creating a new copy in every instance.',{
      bullets:['Arrow functions cannot be called with new.','Forgetting new can cause an error or unintended this behavior.','A constructor initializes an instance; it is different from the Function constructor that builds executable functions from strings.'],
      check:{question:'Will two ordinary new Student("Alex") calls return the same object?',answer:'No. They normally produce different object references even though the name values match.'},
      keyPoint:'Constructor functions are about creating instances, not immediately reusing one shared object.'
    })
  ]
},
{
  goal:'Identify a base case and a recursive step that moves toward it.',
  reference:mdn+'Glossary/Recursion',
  slides:[
    page('Understand','A recursive function calls itself to solve a smaller version of a problem. It needs a reachable base case that stops further calls.',{
      syntax:'function factorial(n) {\n  if (n <= 1) return 1;\n  return n * factorial(n - 1);\n}',
      bullets:['The base case answers the simplest input directly.','The recursive step reduces the remaining problem.','As calls return, their results combine into the final answer.'],
      keyPoint:'Every recursive path needs a way to stop.'
    }),
    page('Example','For a nonnegative integer n, factorial multiplies the integers from n down to 1. By definition, 0! is also 1.',{
      workedExample:true,output:'120',
      steps:['factorial(5) waits for 5 × factorial(4), continuing until factorial(1).','At n = 1, the base case returns 1 without another recursive call.','The waiting calls return 2, 6, 24, then 120 as their multiplications complete.'],
      keyPoint:'The n - 1 step moves each call toward the base case.'
    }),
    page('Remember','Recursion fits nested data, trees, and problems that naturally split into smaller versions. A loop may be simpler for ordinary repetition.',{
      bullets:['Without a reachable base case, calls can exhaust the call stack.','This short factorial example assumes a nonnegative integer; validate other inputs in production code.','Deep recursion can overflow the stack even with a correct base case, and large factorials exceed Number\'s precision.'],
      check:{question:'Why would factorial(n + 1) be wrong in this recursive step?',answer:'For a positive starting value it moves away from n <= 1, so the recursive chain does not reach the intended base case.'},
      keyPoint:'Check both correctness of the stopping rule and progress toward it.'
    })
  ]
}
];

// Enrich the existing content while preserving chapter IDs, quiz keys and examples.
export function enrichFunctionChapters(chapters) {
  return chapters.map((chapter,index)=>{
    const lesson=functionLessons[index];
    return {...chapter,goal:lesson.goal,
      references:[{label:'Learning reference',url:lesson.reference},{label:'MDN reference',url:chapter.source}],
      slides:lesson.slides.map(slide=>({...slide,example:slide.workedExample?chapter.code:undefined}))
    };
  });
}
