const e="https://react.dev/llms.txt",n="2026-12-18",t={learn:{title:"Quick Start",chapter:"Quick Start",part:"GET STARTED",url:"https://react.dev/learn",challenges:[]},"tutorial-tic-tac-toe":{title:"Tutorial: Tic-Tac-Toe",chapter:"Quick Start",part:"GET STARTED",url:"https://react.dev/learn/tutorial-tic-tac-toe",challenges:[]},"thinking-in-react":{title:"Thinking in React",chapter:"Quick Start",part:"GET STARTED",url:"https://react.dev/learn/thinking-in-react",challenges:[]},installation:{title:"Installation",chapter:"Installation",part:"GET STARTED",url:"https://react.dev/learn/installation",challenges:[]},"creating-a-react-app":{title:"Creating a React App",chapter:"Installation",part:"GET STARTED",url:"https://react.dev/learn/creating-a-react-app",challenges:[]},"build-a-react-app-from-scratch":{title:"Build a React App from Scratch",chapter:"Installation",part:"GET STARTED",url:"https://react.dev/learn/build-a-react-app-from-scratch",challenges:[]},"add-react-to-an-existing-project":{title:"Add React to an Existing Project",chapter:"Installation",part:"GET STARTED",url:"https://react.dev/learn/add-react-to-an-existing-project",challenges:[]},setup:{title:"Setup",chapter:"Setup",part:"GET STARTED",url:"https://react.dev/learn/setup",challenges:[]},"editor-setup":{title:"Editor Setup",chapter:"Setup",part:"GET STARTED",url:"https://react.dev/learn/editor-setup",challenges:[]},typescript:{title:"Using TypeScript",chapter:"Setup",part:"GET STARTED",url:"https://react.dev/learn/typescript",challenges:[]},"react-developer-tools":{title:"React Developer Tools",chapter:"Setup",part:"GET STARTED",url:"https://react.dev/learn/react-developer-tools",challenges:[]},"react-compiler":{title:"React Compiler",chapter:"React Compiler",part:"GET STARTED",url:"https://react.dev/learn/react-compiler",challenges:[]},"react-compiler/introduction":{title:"Introduction",chapter:"React Compiler",part:"GET STARTED",url:"https://react.dev/learn/react-compiler/introduction",challenges:[]},"react-compiler/installation":{title:"Installation",chapter:"React Compiler",part:"GET STARTED",url:"https://react.dev/learn/react-compiler/installation",challenges:[]},"react-compiler/incremental-adoption":{title:"Incremental Adoption",chapter:"React Compiler",part:"GET STARTED",url:"https://react.dev/learn/react-compiler/incremental-adoption",challenges:[]},"react-compiler/debugging":{title:"Debugging and Troubleshooting",chapter:"React Compiler",part:"GET STARTED",url:"https://react.dev/learn/react-compiler/debugging",challenges:[]},"describing-the-ui":{title:"Describing the UI",chapter:"Describing the UI",part:"LEARN REACT",url:"https://react.dev/learn/describing-the-ui",challenges:[]},"your-first-component":{title:"Your First Component",chapter:"Describing the UI",part:"LEARN REACT",url:"https://react.dev/learn/your-first-component",challenges:[{n:1,title:"Export the component",prompt:"<p>This sandbox doesn't work because the root component is not exported:</p><p>Try to fix it yourself before looking at the solution!</p>",hint:"",files:[{file:"App.js",lang:"js",code:`function Profile() {
  return (
    <img
      src="https://react.dev/images/docs/scientists/lICfvbD.jpg"
      alt="Aklilu Lemma"
    />
  );
}`},{file:"styles.css",lang:"css",code:"img { height: 181px; }"}],answer:'<p>Add <code>export default</code> before the function definition like so:</p><p>You might be wondering why writing <code>export</code> alone is not enough to fix this example. You can learn the difference between <code>export</code> and <code>export default</code> in <a href="/learn/importing-and-exporting-components" target="_blank" rel="noopener noreferrer">Importing and Exporting Components.</a></p>',answerFiles:[{file:"App.js",lang:"js",code:`export default function Profile() {
  return (
    <img
      src="https://react.dev/images/docs/scientists/lICfvbD.jpg"
      alt="Aklilu Lemma"
    />
  );
}`},{file:"styles.css",lang:"css",code:"img { height: 181px; }"}]},{n:2,title:"Fix the return statement",prompt:"<p>Something isn't right about this <code>return</code> statement. Can you fix it?</p>",hint:'<p>You may get an "Unexpected token" error while trying to fix this. In that case, check that the semicolon appears <i>after</i> the closing parenthesis. Leaving a semicolon inside <code>return ( )</code> will cause an error.</p>',files:[{file:"App.js",lang:"js",code:`export default function Profile() {
  return
    <img src="https://react.dev/images/docs/scientists/jA8hHMpm.jpg" alt="Katsuko Saruhashi" />;
}`},{file:"styles.css",lang:"css",code:"img { height: 180px; }"}],answer:"<p>You can fix this component by moving the return statement to one line like so:</p><p>Or by wrapping the returned JSX markup in parentheses that open right after <code>return</code>:</p>",answerFiles:[{file:"App.js",lang:"js",code:`export default function Profile() {
  return <img src="https://react.dev/images/docs/scientists/jA8hHMpm.jpg" alt="Katsuko Saruhashi" />;
}`},{file:"styles.css",lang:"css",code:"img { height: 180px; }"},{file:"App.js",lang:"js",code:`export default function Profile() {
  return (
    <img
      src="https://react.dev/images/docs/scientists/jA8hHMpm.jpg"
      alt="Katsuko Saruhashi"
    />
  );
}`},{file:"styles.css",lang:"css",code:"img { height: 180px; }"}]},{n:3,title:"Spot the mistake",prompt:"<p>Something's wrong with how the <code>Profile</code> component is declared and used. Can you spot the mistake? (Try to remember how React distinguishes components from the regular HTML tags!)</p>",hint:"",files:[{file:"App.js",lang:"js",code:`function profile() {
  return (
    <img
      src="https://react.dev/images/docs/scientists/QIrZWGIs.jpg"
      alt="Alan L. Hart"
    />
  );
}

export default function Gallery() {
  return (
    <section>
      <h1>Amazing scientists</h1>
      <profile />
      <profile />
      <profile />
    </section>
  );
}`},{file:"styles.css",lang:"css",code:"img { margin: 0 10px 10px 0; height: 90px; }"}],answer:"<p>React component names must start with a capital letter.</p><p>Change <code>function profile()</code> to <code>function Profile()</code>, and then change every <code>&lt;profile /&gt;</code> to <code>&lt;Profile /&gt;</code>:</p>",answerFiles:[{file:"App.js",lang:"js",code:`function Profile() {
  return (
    <img
      src="https://react.dev/images/docs/scientists/QIrZWGIs.jpg"
      alt="Alan L. Hart"
    />
  );
}

export default function Gallery() {
  return (
    <section>
      <h1>Amazing scientists</h1>
      <Profile />
      <Profile />
      <Profile />
    </section>
  );
}`},{file:"styles.css",lang:"css",code:"img { margin: 0 10px 10px 0; }"}]},{n:4,title:"Your own component",prompt:"<p>Write a component from scratch. You can give it any valid name and return any markup. If you're out of ideas, you can write a <code>Congratulations</code> component that shows <code>&lt;h1&gt;Good job!&lt;/h1&gt;</code>. Don't forget to export it!</p>",hint:"",files:[{file:"App.js",lang:"js",code:`// Write your component below!
`}],answer:"",answerFiles:[{file:"App.js",lang:"js",code:`export default function Congratulations() {
  return (
    <h1>Good job!</h1>
  );
}`}]}]},"importing-and-exporting-components":{title:"Importing and Exporting Components",chapter:"Describing the UI",part:"LEARN REACT",url:"https://react.dev/learn/importing-and-exporting-components",challenges:[{n:1,title:"Split the components further",prompt:"<p>Currently, <code>Gallery.js</code> exports both <code>Profile</code> and <code>Gallery</code>, which is a bit confusing.</p><p>Move the <code>Profile</code> component to its own <code>Profile.js</code>, and then change the <code>App</code> component to render both <code>&lt;Profile /&gt;</code> and <code>&lt;Gallery /&gt;</code> one after another.</p><p>You may use either a default or a named export for <code>Profile</code>, but make sure that you use the corresponding import syntax in both <code>App.js</code> and <code>Gallery.js</code>! You can refer to the table from the deep dive above:</p><table><thead><tr><th>Syntax</th><th>Export statement</th><th>Import statement</th></tr></thead><tbody><tr><td>Default</td><td><code>export default function Button() {}</code></td><td><code>import Button from './Button.js';</code></td></tr><tr><td>Named</td><td><code>export function Button() {}</code></td><td><code>import { Button } from './Button.js';</code></td></tr></tbody></table><p>After you get it working with one kind of exports, make it work with the other kind.</p>",hint:"<p>Don't forget to import your components where they are called. Doesn't <code>Gallery</code> use <code>Profile</code>, too?</p>",files:[{file:"src/App.js",lang:"js",code:`import Gallery from './Gallery.js';
import { Profile } from './Gallery.js';

export default function App() {
  return (
    <div>
      <Profile />
    </div>
  );
}`},{file:"src/Gallery.js active",lang:"js",code:`// Move me to Profile.js!
export function Profile() {
  return (
    <img
      src="https://react.dev/images/docs/scientists/QIrZWGIs.jpg"
      alt="Alan L. Hart"
    />
  );
}

export default function Gallery() {
  return (
    <section>
      <h1>Amazing scientists</h1>
      <Profile />
      <Profile />
      <Profile />
    </section>
  );
}`},{file:"src/Profile.js",lang:"js",code:""},{file:"styles.css",lang:"css",code:"img { margin: 0 10px 10px 0; height: 90px; }"}],answer:"<p>This is the solution with named exports:</p><p>This is the solution with default exports:</p>",answerFiles:[{file:"src/App.js",lang:"js",code:`import Gallery from './Gallery.js';
import { Profile } from './Profile.js';

export default function App() {
  return (
    <div>
      <Profile />
      <Gallery />
    </div>
  );
}`},{file:"src/Gallery.js",lang:"js",code:`import { Profile } from './Profile.js';

export default function Gallery() {
  return (
    <section>
      <h1>Amazing scientists</h1>
      <Profile />
      <Profile />
      <Profile />
    </section>
  );
}`},{file:"src/Profile.js",lang:"js",code:`export function Profile() {
  return (
    <img
      src="https://react.dev/images/docs/scientists/QIrZWGIs.jpg"
      alt="Alan L. Hart"
    />
  );
}`},{file:"styles.css",lang:"css",code:"img { margin: 0 10px 10px 0; height: 90px; }"},{file:"src/App.js",lang:"js",code:`import Gallery from './Gallery.js';
import Profile from './Profile.js';

export default function App() {
  return (
    <div>
      <Profile />
      <Gallery />
    </div>
  );
}`},{file:"src/Gallery.js",lang:"js",code:`import Profile from './Profile.js';

export default function Gallery() {
  return (
    <section>
      <h1>Amazing scientists</h1>
      <Profile />
      <Profile />
      <Profile />
    </section>
  );
}`},{file:"src/Profile.js",lang:"js",code:`export default function Profile() {
  return (
    <img
      src="https://react.dev/images/docs/scientists/QIrZWGIs.jpg"
      alt="Alan L. Hart"
    />
  );
}`},{file:"styles.css",lang:"css",code:"img { margin: 0 10px 10px 0; height: 90px; }"}]}]},"writing-markup-with-jsx":{title:"Writing Markup with JSX",chapter:"Describing the UI",part:"LEARN REACT",url:"https://react.dev/learn/writing-markup-with-jsx",challenges:[{n:1,title:"Convert some HTML to JSX",prompt:"<p>This HTML was pasted into a component, but it's not valid JSX. Fix it:</p><p>Whether to do it by hand or using the converter is up to you!</p>",hint:"",files:[{file:"App.js",lang:"js",code:`export default function Bio() {
  return (
    <div class="intro">
      <h1>Welcome to my website!</h1>
    </div>
    <p class="summary">
      You can find my thoughts here.
      <br><br>
      <b>And <i>pictures</b></i> of scientists!
    </p>
  );
}`},{file:"styles.css",lang:"css",code:`.intro {
  background-image: linear-gradient(to left, violet, indigo, blue, green, yellow, orange, red);
  background-clip: text;
  color: transparent;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.summary {
  padding: 20px;
  border: 10px solid gold;
}`}],answer:"",answerFiles:[{file:"App.js",lang:"js",code:`export default function Bio() {
  return (
    <div>
      <div className="intro">
        <h1>Welcome to my website!</h1>
      </div>
      <p className="summary">
        You can find my thoughts here.
        <br /><br />
        <b>And <i>pictures</i></b> of scientists!
      </p>
    </div>
  );
}`},{file:"styles.css",lang:"css",code:`.intro {
  background-image: linear-gradient(to left, violet, indigo, blue, green, yellow, orange, red);
  background-clip: text;
  color: transparent;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.summary {
  padding: 20px;
  border: 10px solid gold;
}`}]}]},"javascript-in-jsx-with-curly-braces":{title:"JavaScript in JSX with Curly Braces",chapter:"Describing the UI",part:"LEARN REACT",url:"https://react.dev/learn/javascript-in-jsx-with-curly-braces",challenges:[{n:1,title:"Fix the mistake",prompt:"<p>This code crashes with an error saying <code>Objects are not valid as a React child</code>:</p><p>Can you find the problem?</p>",hint:"<p>Look for what's inside the curly braces. Are we putting the right thing there?</p>",files:[{file:"App.js",lang:"js",code:`const person = {
  name: 'Gregorio Y. Zara',
  theme: {
    backgroundColor: 'black',
    color: 'pink'
  }
};

export default function TodoList() {
  return (
    <div style={person.theme}>
      <h1>{person}'s Todos</h1>
      <img
        className="avatar"
        src="https://react.dev/images/docs/scientists/7vQD0fPs.jpg"
        alt="Gregorio Y. Zara"
      />
      <ul>
        <li>Improve the videophone</li>
        <li>Prepare aeronautics lectures</li>
        <li>Work on the alcohol-fuelled engine</li>
      </ul>
    </div>
  );
}`},{file:"styles.css",lang:"css",code:`body { padding: 0; margin: 0 }
body > div > div { padding: 20px; }
.avatar { border-radius: 50%; height: 90px; }`}],answer:"<p>This is happening because this example renders <i>an object itself</i> into the markup rather than a string: <code>&lt;h1&gt;{person}'s Todos&lt;/h1&gt;</code> is trying to render the entire <code>person</code> object! Including raw objects as text content throws an error because React doesn't know how you want to display them.</p><p>To fix it, replace <code>&lt;h1&gt;{person}'s Todos&lt;/h1&gt;</code> with <code>&lt;h1&gt;{person.name}'s Todos&lt;/h1&gt;</code>:</p>",answerFiles:[{file:"App.js",lang:"js",code:`const person = {
  name: 'Gregorio Y. Zara',
  theme: {
    backgroundColor: 'black',
    color: 'pink'
  }
};

export default function TodoList() {
  return (
    <div style={person.theme}>
      <h1>{person.name}'s Todos</h1>
      <img
        className="avatar"
        src="https://react.dev/images/docs/scientists/7vQD0fPs.jpg"
        alt="Gregorio Y. Zara"
      />
      <ul>
        <li>Improve the videophone</li>
        <li>Prepare aeronautics lectures</li>
        <li>Work on the alcohol-fuelled engine</li>
      </ul>
    </div>
  );
}`},{file:"styles.css",lang:"css",code:`body { padding: 0; margin: 0 }
body > div > div { padding: 20px; }
.avatar { border-radius: 50%; height: 90px; }`}]},{n:2,title:"Extract information into an object",prompt:"<p>Extract the image URL into the <code>person</code> object.</p>",hint:"",files:[{file:"App.js",lang:"js",code:`const person = {
  name: 'Gregorio Y. Zara',
  theme: {
    backgroundColor: 'black',
    color: 'pink'
  }
};

export default function TodoList() {
  return (
    <div style={person.theme}>
      <h1>{person.name}'s Todos</h1>
      <img
        className="avatar"
        src="https://react.dev/images/docs/scientists/7vQD0fPs.jpg"
        alt="Gregorio Y. Zara"
      />
      <ul>
        <li>Improve the videophone</li>
        <li>Prepare aeronautics lectures</li>
        <li>Work on the alcohol-fuelled engine</li>
      </ul>
    </div>
  );
}`},{file:"styles.css",lang:"css",code:`body { padding: 0; margin: 0 }
body > div > div { padding: 20px; }
.avatar { border-radius: 50%; height: 90px; }`}],answer:"<p>Move the image URL into a property called <code>person.imageUrl</code> and read it from the <code>&lt;img&gt;</code> tag using the curlies:</p>",answerFiles:[{file:"App.js",lang:"js",code:`const person = {
  name: 'Gregorio Y. Zara',
  imageUrl: "https://react.dev/images/docs/scientists/7vQD0fPs.jpg",
  theme: {
    backgroundColor: 'black',
    color: 'pink'
  }
};

export default function TodoList() {
  return (
    <div style={person.theme}>
      <h1>{person.name}'s Todos</h1>
      <img
        className="avatar"
        src={person.imageUrl}
        alt="Gregorio Y. Zara"
      />
      <ul>
        <li>Improve the videophone</li>
        <li>Prepare aeronautics lectures</li>
        <li>Work on the alcohol-fuelled engine</li>
      </ul>
    </div>
  );
}`},{file:"styles.css",lang:"css",code:`body { padding: 0; margin: 0 }
body > div > div { padding: 20px; }
.avatar { border-radius: 50%; height: 90px; }`}]},{n:3,title:"Write an expression inside JSX curly braces",prompt:"<p>In the object below, the full image URL is split into four parts: base URL, <code>imageId</code>, <code>imageSize</code>, and file extension.</p><p>We want the image URL to combine these attributes together: base URL (always <code>'https://react.dev/images/docs/scientists/'</code>), <code>imageId</code> (<code>'7vQD0fP'</code>), <code>imageSize</code> (<code>'s'</code>), and file extension (always <code>'.jpg'</code>). However, something is wrong with how the <code>&lt;img&gt;</code> tag specifies its <code>src</code>.</p><p>Can you fix it?</p><p>To check that your fix worked, try changing the value of <code>imageSize</code> to <code>'b'</code>. The image should resize after your edit.</p>",hint:"",files:[{file:"App.js",lang:"js",code:`
const baseUrl = 'https://react.dev/images/docs/scientists/';
const person = {
  name: 'Gregorio Y. Zara',
  imageId: '7vQD0fP',
  imageSize: 's',
  theme: {
    backgroundColor: 'black',
    color: 'pink'
  }
};

export default function TodoList() {
  return (
    <div style={person.theme}>
      <h1>{person.name}'s Todos</h1>
      <img
        className="avatar"
        src="{baseUrl}{person.imageId}{person.imageSize}.jpg"
        alt={person.name}
      />
      <ul>
        <li>Improve the videophone</li>
        <li>Prepare aeronautics lectures</li>
        <li>Work on the alcohol-fuelled engine</li>
      </ul>
    </div>
  );
}`},{file:"styles.css",lang:"css",code:`body { padding: 0; margin: 0 }
body > div > div { padding: 20px; }
.avatar { border-radius: 50%; }`}],answer:"<p>You can write it as <code>src={baseUrl + person.imageId + person.imageSize + '.jpg'}</code>.</p><ol><li><code>{</code> opens the JavaScript expression</li><li><code>baseUrl + person.imageId + person.imageSize + '.jpg'</code> produces the correct URL string</li><li><code>}</code> closes the JavaScript expression</li></ol><p>You can also move this expression into a separate function like <code>getImageUrl</code> below:</p><p>Variables and functions can help you keep the markup simple!</p>",answerFiles:[{file:"App.js",lang:"js",code:`const baseUrl = 'https://react.dev/images/docs/scientists/';
const person = {
  name: 'Gregorio Y. Zara',
  imageId: '7vQD0fP',
  imageSize: 's',
  theme: {
    backgroundColor: 'black',
    color: 'pink'
  }
};

export default function TodoList() {
  return (
    <div style={person.theme}>
      <h1>{person.name}'s Todos</h1>
      <img
        className="avatar"
        src={baseUrl + person.imageId + person.imageSize + '.jpg'}
        alt={person.name}
      />
      <ul>
        <li>Improve the videophone</li>
        <li>Prepare aeronautics lectures</li>
        <li>Work on the alcohol-fuelled engine</li>
      </ul>
    </div>
  );
}`},{file:"styles.css",lang:"css",code:`body { padding: 0; margin: 0 }
body > div > div { padding: 20px; }
.avatar { border-radius: 50%; }`},{file:"src/App.js",lang:"js",code:`import { getImageUrl } from './utils.js'

const person = {
  name: 'Gregorio Y. Zara',
  imageId: '7vQD0fP',
  imageSize: 's',
  theme: {
    backgroundColor: 'black',
    color: 'pink'
  }
};

export default function TodoList() {
  return (
    <div style={person.theme}>
      <h1>{person.name}'s Todos</h1>
      <img
        className="avatar"
        src={getImageUrl(person)}
        alt={person.name}
      />
      <ul>
        <li>Improve the videophone</li>
        <li>Prepare aeronautics lectures</li>
        <li>Work on the alcohol-fuelled engine</li>
      </ul>
    </div>
  );
}`},{file:"src/utils.js",lang:"js",code:`export function getImageUrl(person) {
  return (
    'https://react.dev/images/docs/scientists/' +
    person.imageId +
    person.imageSize +
    '.jpg'
  );
}`},{file:"styles.css",lang:"css",code:`body { padding: 0; margin: 0 }
body > div > div { padding: 20px; }
.avatar { border-radius: 50%; }`}]}]},"passing-props-to-a-component":{title:"Passing Props to a Component",chapter:"Describing the UI",part:"LEARN REACT",url:"https://react.dev/learn/passing-props-to-a-component",challenges:[{n:1,title:"Extract a component",prompt:"<p>This <code>Gallery</code> component contains some very similar markup for two profiles. Extract a <code>Profile</code> component out of it to reduce the duplication. You'll need to choose what props to pass to it.</p>",hint:"<p>Start by extracting the markup for one of the scientists. Then find the pieces that don't match it in the second example, and make them configurable by props.</p>",files:[{file:"src/App.js",lang:"js",code:`import { getImageUrl } from './utils.js';

export default function Gallery() {
  return (
    <div>
      <h1>Notable Scientists</h1>
      <section className="profile">
        <h2>Maria Skłodowska-Curie</h2>
        <img
          className="avatar"
          src={getImageUrl('szV5sdG')}
          alt="Maria Skłodowska-Curie"
          width={70}
          height={70}
        />
        <ul>
          <li>
            <b>Profession: </b>
            physicist and chemist
          </li>
          <li>
            <b>Awards: 4 </b>
            (Nobel Prize in Physics, Nobel Prize in Chemistry, Davy Medal, Matteucci Medal)
          </li>
          <li>
            <b>Discovered: </b>
            polonium (chemical element)
          </li>
        </ul>
      </section>
      <section className="profile">
        <h2>Katsuko Saruhashi</h2>
        <img
          className="avatar"
          src={getImageUrl('YfeOqp2')}
          alt="Katsuko Saruhashi"
          width={70}
          height={70}
        />
        <ul>
          <li>
            <b>Profession: </b>
            geochemist
          </li>
          <li>
            <b>Awards: 2 </b>
            (Miyake Prize for geochemistry, Tanaka Prize)
          </li>
          <li>
            <b>Discovered: </b>
            a method for measuring carbon dioxide in seawater
          </li>
        </ul>
      </section>
    </div>
  );
}`},{file:"src/utils.js",lang:"js",code:`export function getImageUrl(imageId, size = 's') {
  return (
    'https://react.dev/images/docs/scientists/' +
    imageId +
    size +
    '.jpg'
  );
}`},{file:"styles.css",lang:"css",code:`.avatar { margin: 5px; border-radius: 50%; min-height: 70px; }
.profile {
  border: 1px solid #aaa;
  border-radius: 6px;
  margin-top: 20px;
  padding: 10px;
}
h1, h2 { margin: 5px; }
h1 { margin-bottom: 10px; }
ul { padding: 0px 10px 0px 20px; }
li { margin: 5px; }`}],answer:"<p>In this solution, the <code>Profile</code> component accepts multiple props: <code>imageId</code> (a string), <code>name</code> (a string), <code>profession</code> (a string), <code>awards</code> (an array of strings), <code>discovery</code> (a string), and <code>imageSize</code> (a number).</p><p>Note that the <code>imageSize</code> prop has a default value, which is why we don't pass it to the component.</p><p>Note how you don't need a separate <code>awardCount</code> prop if <code>awards</code> is an array. Then you can use <code>awards.length</code> to count the number of awards. Remember that props can take any values, and that includes arrays too!</p><p>Another solution, which is more similar to the earlier examples on this page, is to group all information about a person in a single object, and pass that object as one prop:</p><p>Although the syntax looks slightly different because you're describing properties of a JavaScript object rather than a collection of JSX attributes, these examples are mostly equivalent, and you can pick either approach.</p>",answerFiles:[{file:"src/App.js",lang:"js",code:`import { getImageUrl } from './utils.js';

function Profile({
  imageId,
  name,
  profession,
  awards,
  discovery,
  imageSize = 70
}) {
  return (
    <section className="profile">
      <h2>{name}</h2>
      <img
        className="avatar"
        src={getImageUrl(imageId)}
        alt={name}
        width={imageSize}
        height={imageSize}
      />
      <ul>
        <li><b>Profession:</b> {profession}</li>
        <li>
          <b>Awards: {awards.length} </b>
          ({awards.join(', ')})
        </li>
        <li>
          <b>Discovered: </b>
          {discovery}
        </li>
      </ul>
    </section>
  );
}

export default function Gallery() {
  return (
    <div>
      <h1>Notable Scientists</h1>
      <Profile
        imageId="szV5sdG"
        name="Maria Skłodowska-Curie"
        profession="physicist and chemist"
        discovery="polonium (chemical element)"
        awards={[
          'Nobel Prize in Physics',
          'Nobel Prize in Chemistry',
          'Davy Medal',
          'Matteucci Medal'
        ]}
      />
      <Profile
        imageId='YfeOqp2'
        name='Katsuko Saruhashi'
        profession='geochemist'
        discovery="a method for measuring carbon dioxide in seawater"
        awards={[
          'Miyake Prize for geochemistry',
          'Tanaka Prize'
        ]}
      />
    </div>
  );
}`},{file:"src/utils.js",lang:"js",code:`export function getImageUrl(imageId, size = 's') {
  return (
    'https://react.dev/images/docs/scientists/' +
    imageId +
    size +
    '.jpg'
  );
}`},{file:"styles.css",lang:"css",code:`.avatar { margin: 5px; border-radius: 50%; min-height: 70px; }
.profile {
  border: 1px solid #aaa;
  border-radius: 6px;
  margin-top: 20px;
  padding: 10px;
}
h1, h2 { margin: 5px; }
h1 { margin-bottom: 10px; }
ul { padding: 0px 10px 0px 20px; }
li { margin: 5px; }`},{file:"src/App.js",lang:"js",code:`import { getImageUrl } from './utils.js';

function Profile({ person, imageSize = 70 }) {
  const imageSrc = getImageUrl(person)

  return (
    <section className="profile">
      <h2>{person.name}</h2>
      <img
        className="avatar"
        src={imageSrc}
        alt={person.name}
        width={imageSize}
        height={imageSize}
      />
      <ul>
        <li>
          <b>Profession:</b> {person.profession}
        </li>
        <li>
          <b>Awards: {person.awards.length} </b>
          ({person.awards.join(', ')})
        </li>
        <li>
          <b>Discovered: </b>
          {person.discovery}
        </li>
      </ul>
    </section>
  )
}

export default function Gallery() {
  return (
    <div>
      <h1>Notable Scientists</h1>
      <Profile person={{
        imageId: 'szV5sdG',
        name: 'Maria Skłodowska-Curie',
        profession: 'physicist and chemist',
        discovery: 'polonium (chemical element)',
        awards: [
          'Nobel Prize in Physics',
          'Nobel Prize in Chemistry',
          'Davy Medal',
          'Matteucci Medal'
        ],
      }} />
      <Profile person={{
        imageId: 'YfeOqp2',
        name: 'Katsuko Saruhashi',
        profession: 'geochemist',
        discovery: 'a method for measuring carbon dioxide in seawater',
        awards: [
          'Miyake Prize for geochemistry',
          'Tanaka Prize'
        ],
      }} />
    </div>
  );
}`},{file:"src/utils.js",lang:"js",code:`export function getImageUrl(person, size = 's') {
  return (
    'https://react.dev/images/docs/scientists/' +
    person.imageId +
    size +
    '.jpg'
  );
}`},{file:"styles.css",lang:"css",code:`.avatar { margin: 5px; border-radius: 50%; min-height: 70px; }
.profile {
  border: 1px solid #aaa;
  border-radius: 6px;
  margin-top: 20px;
  padding: 10px;
}
h1, h2 { margin: 5px; }
h1 { margin-bottom: 10px; }
ul { padding: 0px 10px 0px 20px; }
li { margin: 5px; }`}]},{n:2,title:"Adjust the image size based on a prop",prompt:`<p>In this example, <code>Avatar</code> receives a numeric <code>size</code> prop which determines the <code>&lt;img&gt;</code> width and height. The <code>size</code> prop is set to <code>40</code> in this example. However, if you open the image in a new tab, you'll notice that the image itself is larger (<code>160</code> pixels). The real image size is determined by which thumbnail size you're requesting.</p><p>Change the <code>Avatar</code> component to request the closest image size based on the <code>size</code> prop. Specifically, if the <code>size</code> is less than <code>90</code>, pass <code>'s'</code> ("small") rather than <code>'b'</code> ("big") to the <code>getImageUrl</code> function. Verify that your changes work by rendering avatars with different values of the <code>size</code> prop and opening images in a new tab.</p>`,hint:"",files:[{file:"src/App.js",lang:"js",code:`import { getImageUrl } from './utils.js';

function Avatar({ person, size }) {
  return (
    <img
      className="avatar"
      src={getImageUrl(person, 'b')}
      alt={person.name}
      width={size}
      height={size}
    />
  );
}

export default function Profile() {
  return (
    <Avatar
      size={40}
      person={{
        name: 'Gregorio Y. Zara',
        imageId: '7vQD0fP'
      }}
    />
  );
}`},{file:"src/utils.js",lang:"js",code:`export function getImageUrl(person, size) {
  return (
    'https://react.dev/images/docs/scientists/' +
    person.imageId +
    size +
    '.jpg'
  );
}`},{file:"styles.css",lang:"css",code:".avatar { margin: 20px; border-radius: 50%; }"}],answer:'<p>Here is how you could go about it:</p><p>You could also show a sharper image for high DPI screens by taking <a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/devicePixelRatio" target="_blank" rel="noopener noreferrer"><code>window.devicePixelRatio</code></a> into account:</p><p>Props let you encapsulate logic like this inside the <code>Avatar</code> component (and change it later if needed) so that everyone can use the <code>&lt;Avatar&gt;</code> component without thinking about how the images are requested and resized.</p>',answerFiles:[{file:"src/App.js",lang:"js",code:`import { getImageUrl } from './utils.js';

function Avatar({ person, size }) {
  let thumbnailSize = 's';
  if (size > 90) {
    thumbnailSize = 'b';
  }
  return (
    <img
      className="avatar"
      src={getImageUrl(person, thumbnailSize)}
      alt={person.name}
      width={size}
      height={size}
    />
  );
}

export default function Profile() {
  return (
    <>
      <Avatar
        size={40}
        person={{
          name: 'Gregorio Y. Zara',
          imageId: '7vQD0fP'
        }}
      />
      <Avatar
        size={120}
        person={{
          name: 'Gregorio Y. Zara',
          imageId: '7vQD0fP'
        }}
      />
    </>
  );
}`},{file:"src/utils.js",lang:"js",code:`export function getImageUrl(person, size) {
  return (
    'https://react.dev/images/docs/scientists/' +
    person.imageId +
    size +
    '.jpg'
  );
}`},{file:"styles.css",lang:"css",code:".avatar { margin: 20px; border-radius: 50%; }"},{file:"src/App.js",lang:"js",code:`import { getImageUrl } from './utils.js';

const ratio = window.devicePixelRatio;

function Avatar({ person, size }) {
  let thumbnailSize = 's';
  if (size * ratio > 90) {
    thumbnailSize = 'b';
  }
  return (
    <img
      className="avatar"
      src={getImageUrl(person, thumbnailSize)}
      alt={person.name}
      width={size}
      height={size}
    />
  );
}

export default function Profile() {
  return (
    <>
      <Avatar
        size={40}
        person={{
          name: 'Gregorio Y. Zara',
          imageId: '7vQD0fP'
        }}
      />
      <Avatar
        size={70}
        person={{
          name: 'Gregorio Y. Zara',
          imageId: '7vQD0fP'
        }}
      />
      <Avatar
        size={120}
        person={{
          name: 'Gregorio Y. Zara',
          imageId: '7vQD0fP'
        }}
      />
    </>
  );
}`},{file:"src/utils.js",lang:"js",code:`export function getImageUrl(person, size) {
  return (
    'https://react.dev/images/docs/scientists/' +
    person.imageId +
    size +
    '.jpg'
  );
}`},{file:"styles.css",lang:"css",code:".avatar { margin: 20px; border-radius: 50%; }"}]},{n:3,title:"Passing JSX in a children prop",prompt:"<p>Extract a <code>Card</code> component from the markup below, and use the <code>children</code> prop to pass different JSX to it:</p>",hint:"<p>Any JSX you put inside of a component's tag will be passed as the <code>children</code> prop to that component.</p>",files:[{file:"App.js",lang:"js",code:`export default function Profile() {
  return (
    <div>
      <div className="card">
        <div className="card-content">
          <h1>Photo</h1>
          <img
            className="avatar"
            src="https://react.dev/images/docs/scientists/OKS67lhm.jpg"
            alt="Aklilu Lemma"
            width={70}
            height={70}
          />
        </div>
      </div>
      <div className="card">
        <div className="card-content">
          <h1>About</h1>
          <p>Aklilu Lemma was a distinguished Ethiopian scientist who discovered a natural treatment to schistosomiasis.</p>
        </div>
      </div>
    </div>
  );
}`},{file:"styles.css",lang:"css",code:`.card {
  width: fit-content;
  margin: 20px;
  padding: 20px;
  border: 1px solid #aaa;
  border-radius: 20px;
  background: #fff;
}
.card-content {
  text-align: center;
}
.avatar {
  margin: 10px;
  border-radius: 50%;
}
h1 {
  margin: 5px;
  padding: 0;
  font-size: 24px;
}`}],answer:"<p>This is how you can use the <code>Card</code> component in both places:</p><p>You can also make <code>title</code> a separate prop if you want every <code>Card</code> to always have a title:</p>",answerFiles:[{file:"App.js",lang:"js",code:`function Card({ children }) {
  return (
    <div className="card">
      <div className="card-content">
        {children}
      </div>
    </div>
  );
}

export default function Profile() {
  return (
    <div>
      <Card>
        <h1>Photo</h1>
        <img
          className="avatar"
          src="https://react.dev/images/docs/scientists/OKS67lhm.jpg"
          alt="Aklilu Lemma"
          width={100}
          height={100}
        />
      </Card>
      <Card>
        <h1>About</h1>
        <p>Aklilu Lemma was a distinguished Ethiopian scientist who discovered a natural treatment to schistosomiasis.</p>
      </Card>
    </div>
  );
}`},{file:"styles.css",lang:"css",code:`.card {
  width: fit-content;
  margin: 20px;
  padding: 20px;
  border: 1px solid #aaa;
  border-radius: 20px;
  background: #fff;
}
.card-content {
  text-align: center;
}
.avatar {
  margin: 10px;
  border-radius: 50%;
}
h1 {
  margin: 5px;
  padding: 0;
  font-size: 24px;
}`},{file:"App.js",lang:"js",code:`function Card({ children, title }) {
  return (
    <div className="card">
      <div className="card-content">
        <h1>{title}</h1>
        {children}
      </div>
    </div>
  );
}

export default function Profile() {
  return (
    <div>
      <Card title="Photo">
        <img
          className="avatar"
          src="https://react.dev/images/docs/scientists/OKS67lhm.jpg"
          alt="Aklilu Lemma"
          width={100}
          height={100}
        />
      </Card>
      <Card title="About">
        <p>Aklilu Lemma was a distinguished Ethiopian scientist who discovered a natural treatment to schistosomiasis.</p>
      </Card>
    </div>
  );
}`},{file:"styles.css",lang:"css",code:`.card {
  width: fit-content;
  margin: 20px;
  padding: 20px;
  border: 1px solid #aaa;
  border-radius: 20px;
  background: #fff;
}
.card-content {
  text-align: center;
}
.avatar {
  margin: 10px;
  border-radius: 50%;
}
h1 {
  margin: 5px;
  padding: 0;
  font-size: 24px;
}`}]}]},"conditional-rendering":{title:"Conditional Rendering",chapter:"Describing the UI",part:"LEARN REACT",url:"https://react.dev/learn/conditional-rendering",challenges:[{n:1,title:"Show an icon for incomplete items with ? :",prompt:"<p>Use the conditional operator (<code>cond ? a : b</code>) to render a ❌ if <code>isPacked</code> isn’t <code>true</code>.</p>",hint:"",files:[{file:"App.js",lang:"js",code:`function Item({ name, isPacked }) {
  return (
    <li className="item">
      {name} {isPacked && '✅'}
    </li>
  );
}

export default function PackingList() {
  return (
    <section>
      <h1>Sally Ride's Packing List</h1>
      <ul>
        <Item
          isPacked={true}
          name="Space suit"
        />
        <Item
          isPacked={true}
          name="Helmet with a golden leaf"
        />
        <Item
          isPacked={false}
          name="Photo of Tam"
        />
      </ul>
    </section>
  );
}`}],answer:"",answerFiles:[{file:"App.js",lang:"js",code:`function Item({ name, isPacked }) {
  return (
    <li className="item">
      {name} {isPacked ? '✅' : '❌'}
    </li>
  );
}

export default function PackingList() {
  return (
    <section>
      <h1>Sally Ride's Packing List</h1>
      <ul>
        <Item
          isPacked={true}
          name="Space suit"
        />
        <Item
          isPacked={true}
          name="Helmet with a golden leaf"
        />
        <Item
          isPacked={false}
          name="Photo of Tam"
        />
      </ul>
    </section>
  );
}`}]},{n:2,title:"Show the item importance with &&",prompt:`<p>In this example, each <code>Item</code> receives a numerical <code>importance</code> prop. Use the <code>&amp;&amp;</code> operator to render "_(Importance: X)_" in italics, but only for items that have non-zero importance. Your item list should end up looking like this:</p><ul><li>Space suit _(Importance: 9)_</li><li>Helmet with a golden leaf</li><li>Photo of Tam _(Importance: 6)_</li></ul><p>Don't forget to add a space between the two labels!</p>`,hint:"",files:[{file:"App.js",lang:"js",code:`function Item({ name, importance }) {
  return (
    <li className="item">
      {name}
    </li>
  );
}

export default function PackingList() {
  return (
    <section>
      <h1>Sally Ride's Packing List</h1>
      <ul>
        <Item
          importance={9}
          name="Space suit"
        />
        <Item
          importance={0}
          name="Helmet with a golden leaf"
        />
        <Item
          importance={6}
          name="Photo of Tam"
        />
      </ul>
    </section>
  );
}`}],answer:"<p>This should do the trick:</p><p>Note that you must write <code>importance &gt; 0 &amp;&amp; ...</code> rather than <code>importance &amp;&amp; ...</code> so that if the <code>importance</code> is <code>0</code>, <code>0</code> isn't rendered as the result!</p><p>In this solution, two separate conditions are used to insert a space between the name and the importance label. Alternatively, you could use a Fragment with a leading space: <code>importance &gt; 0 &amp;&amp; &lt;&gt; &lt;i&gt;...&lt;/i&gt;&lt;/&gt;</code> or add a space immediately inside the <code>&lt;i&gt;</code>:  <code>importance &gt; 0 &amp;&amp; &lt;i&gt; ...&lt;/i&gt;</code>.</p>",answerFiles:[{file:"App.js",lang:"js",code:`function Item({ name, importance }) {
  return (
    <li className="item">
      {name}
      {importance > 0 && ' '}
      {importance > 0 &&
        <i>(Importance: {importance})</i>
      }
    </li>
  );
}

export default function PackingList() {
  return (
    <section>
      <h1>Sally Ride's Packing List</h1>
      <ul>
        <Item
          importance={9}
          name="Space suit"
        />
        <Item
          importance={0}
          name="Helmet with a golden leaf"
        />
        <Item
          importance={6}
          name="Photo of Tam"
        />
      </ul>
    </section>
  );
}`}]},{n:3,title:"Refactor a series of ? : to if and variables",prompt:`<p>This <code>Drink</code> component uses a series of <code>? :</code> conditions to show different information depending on whether the <code>name</code> prop is <code>"tea"</code> or <code>"coffee"</code>. The problem is that the information about each drink is spread across multiple conditions. Refactor this code to use a single <code>if</code> statement instead of three <code>? :</code> conditions.</p><p>Once you've refactored the code to use <code>if</code>, do you have further ideas on how to simplify it?</p>`,hint:"",files:[{file:"App.js",lang:"js",code:`function Drink({ name }) {
  return (
    <section>
      <h1>{name}</h1>
      <dl>
        <dt>Part of plant</dt>
        <dd>{name === 'tea' ? 'leaf' : 'bean'}</dd>
        <dt>Caffeine content</dt>
        <dd>{name === 'tea' ? '15–70 mg/cup' : '80–185 mg/cup'}</dd>
        <dt>Age</dt>
        <dd>{name === 'tea' ? '4,000+ years' : '1,000+ years'}</dd>
      </dl>
    </section>
  );
}

export default function DrinkList() {
  return (
    <div>
      <Drink name="tea" />
      <Drink name="coffee" />
    </div>
  );
}`}],answer:"<p>There are multiple ways you could go about this, but here is one starting point:</p><p>Here the information about each drink is grouped together instead of being spread across multiple conditions. This makes it easier to add more drinks in the future.</p><p>Another solution would be to remove the condition altogether by moving the information into objects:</p>",answerFiles:[{file:"App.js",lang:"js",code:`function Drink({ name }) {
  let part, caffeine, age;
  if (name === 'tea') {
    part = 'leaf';
    caffeine = '15–70 mg/cup';
    age = '4,000+ years';
  } else if (name === 'coffee') {
    part = 'bean';
    caffeine = '80–185 mg/cup';
    age = '1,000+ years';
  }
  return (
    <section>
      <h1>{name}</h1>
      <dl>
        <dt>Part of plant</dt>
        <dd>{part}</dd>
        <dt>Caffeine content</dt>
        <dd>{caffeine}</dd>
        <dt>Age</dt>
        <dd>{age}</dd>
      </dl>
    </section>
  );
}

export default function DrinkList() {
  return (
    <div>
      <Drink name="tea" />
      <Drink name="coffee" />
    </div>
  );
}`},{file:"App.js",lang:"js",code:`const drinks = {
  tea: {
    part: 'leaf',
    caffeine: '15–70 mg/cup',
    age: '4,000+ years'
  },
  coffee: {
    part: 'bean',
    caffeine: '80–185 mg/cup',
    age: '1,000+ years'
  }
};

function Drink({ name }) {
  const info = drinks[name];
  return (
    <section>
      <h1>{name}</h1>
      <dl>
        <dt>Part of plant</dt>
        <dd>{info.part}</dd>
        <dt>Caffeine content</dt>
        <dd>{info.caffeine}</dd>
        <dt>Age</dt>
        <dd>{info.age}</dd>
      </dl>
    </section>
  );
}

export default function DrinkList() {
  return (
    <div>
      <Drink name="tea" />
      <Drink name="coffee" />
    </div>
  );
}`}]}]},"rendering-lists":{title:"Rendering Lists",chapter:"Describing the UI",part:"LEARN REACT",url:"https://react.dev/learn/rendering-lists",challenges:[{n:1,title:"Splitting a list in two",prompt:"<p>This example shows a list of all people.</p><p>Change it to show two separate lists one after another: <b>Chemists</b> and <b>Everyone Else.</b> Like previously, you can determine whether a person is a chemist by checking if <code>person.profession === 'chemist'</code>.</p>",hint:"",files:[{file:"src/App.js",lang:"js",code:`import { people } from './data.js';
import { getImageUrl } from './utils.js';

export default function List() {
  const listItems = people.map(person =>
    <li key={person.id}>
      <img
        src={getImageUrl(person)}
        alt={person.name}
      />
      <p>
        <b>{person.name}:</b>
        {' ' + person.profession + ' '}
        known for {person.accomplishment}
      </p>
    </li>
  );
  return (
    <article>
      <h1>Scientists</h1>
      <ul>{listItems}</ul>
    </article>
  );
}`},{file:"src/data.js",lang:"js",code:`export const people = [{
  id: 0,
  name: 'Creola Katherine Johnson',
  profession: 'mathematician',
  accomplishment: 'spaceflight calculations',
  imageId: 'MK3eW3A'
}, {
  id: 1,
  name: 'Mario José Molina-Pasquel Henríquez',
  profession: 'chemist',
  accomplishment: 'discovery of Arctic ozone hole',
  imageId: 'mynHUSa'
}, {
  id: 2,
  name: 'Mohammad Abdus Salam',
  profession: 'physicist',
  accomplishment: 'electromagnetism theory',
  imageId: 'bE7W1ji'
}, {
  id: 3,
  name: 'Percy Lavon Julian',
  profession: 'chemist',
  accomplishment: 'pioneering cortisone drugs, steroids and birth control pills',
  imageId: 'IOjWm71'
}, {
  id: 4,
  name: 'Subrahmanyan Chandrasekhar',
  profession: 'astrophysicist',
  accomplishment: 'white dwarf star mass calculations',
  imageId: 'lrWQx8l'
}];`},{file:"src/utils.js",lang:"js",code:`export function getImageUrl(person) {
  return (
    'https://react.dev/images/docs/scientists/' +
    person.imageId +
    's.jpg'
  );
}`},{file:"styles.css",lang:"css",code:`ul { list-style-type: none; padding: 0px 10px; }
li {
  margin-bottom: 10px;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 20px;
  align-items: center;
}
img { width: 100px; height: 100px; border-radius: 50%; }`}],answer:"<p>You could use <code>filter()</code> twice, creating two separate arrays, and then <code>map</code> over both of them:</p><p>In this solution, the <code>map</code> calls are placed directly inline into the parent <code>&lt;ul&gt;</code> elements, but you could introduce variables for them if you find that more readable.</p><p>There is still a bit duplication between the rendered lists. You can go further and extract the repetitive parts into a <code>&lt;ListSection&gt;</code> component:</p><p>A very attentive reader might notice that with two <code>filter</code> calls, we check each person's profession twice. Checking a property is very fast, so in this example it's fine. If your logic was more expensive than that, you could replace the <code>filter</code> calls with a loop that manually constructs the arrays and checks each person once.</p><p>In fact, if <code>people</code> never change, you could move this code out of your component. From React's perspective, all that matters is that you give it an array of JSX nodes in the end. It doesn't care how you produce that array:</p>",answerFiles:[{file:"src/App.js",lang:"js",code:`import { people } from './data.js';
import { getImageUrl } from './utils.js';

export default function List() {
  const chemists = people.filter(person =>
    person.profession === 'chemist'
  );
  const everyoneElse = people.filter(person =>
    person.profession !== 'chemist'
  );
  return (
    <article>
      <h1>Scientists</h1>
      <h2>Chemists</h2>
      <ul>
        {chemists.map(person =>
          <li key={person.id}>
            <img
              src={getImageUrl(person)}
              alt={person.name}
            />
            <p>
              <b>{person.name}:</b>
              {' ' + person.profession + ' '}
              known for {person.accomplishment}
            </p>
          </li>
        )}
      </ul>
      <h2>Everyone Else</h2>
      <ul>
        {everyoneElse.map(person =>
          <li key={person.id}>
            <img
              src={getImageUrl(person)}
              alt={person.name}
            />
            <p>
              <b>{person.name}:</b>
              {' ' + person.profession + ' '}
              known for {person.accomplishment}
            </p>
          </li>
        )}
      </ul>
    </article>
  );
}`},{file:"src/data.js",lang:"js",code:`export const people = [{
  id: 0,
  name: 'Creola Katherine Johnson',
  profession: 'mathematician',
  accomplishment: 'spaceflight calculations',
  imageId: 'MK3eW3A'
}, {
  id: 1,
  name: 'Mario José Molina-Pasquel Henríquez',
  profession: 'chemist',
  accomplishment: 'discovery of Arctic ozone hole',
  imageId: 'mynHUSa'
}, {
  id: 2,
  name: 'Mohammad Abdus Salam',
  profession: 'physicist',
  accomplishment: 'electromagnetism theory',
  imageId: 'bE7W1ji'
}, {
  id: 3,
  name: 'Percy Lavon Julian',
  profession: 'chemist',
  accomplishment: 'pioneering cortisone drugs, steroids and birth control pills',
  imageId: 'IOjWm71'
}, {
  id: 4,
  name: 'Subrahmanyan Chandrasekhar',
  profession: 'astrophysicist',
  accomplishment: 'white dwarf star mass calculations',
  imageId: 'lrWQx8l'
}];`},{file:"src/utils.js",lang:"js",code:`export function getImageUrl(person) {
  return (
    'https://react.dev/images/docs/scientists/' +
    person.imageId +
    's.jpg'
  );
}`},{file:"styles.css",lang:"css",code:`ul { list-style-type: none; padding: 0px 10px; }
li {
  margin-bottom: 10px;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 20px;
  align-items: center;
}
img { width: 100px; height: 100px; border-radius: 50%; }`},{file:"src/App.js",lang:"js",code:`import { people } from './data.js';
import { getImageUrl } from './utils.js';

function ListSection({ title, people }) {
  return (
    <>
      <h2>{title}</h2>
      <ul>
        {people.map(person =>
          <li key={person.id}>
            <img
              src={getImageUrl(person)}
              alt={person.name}
            />
            <p>
              <b>{person.name}:</b>
              {' ' + person.profession + ' '}
              known for {person.accomplishment}
            </p>
          </li>
        )}
      </ul>
    </>
  );
}

export default function List() {
  const chemists = people.filter(person =>
    person.profession === 'chemist'
  );
  const everyoneElse = people.filter(person =>
    person.profession !== 'chemist'
  );
  return (
    <article>
      <h1>Scientists</h1>
      <ListSection
        title="Chemists"
        people={chemists}
      />
      <ListSection
        title="Everyone Else"
        people={everyoneElse}
      />
    </article>
  );
}`},{file:"src/data.js",lang:"js",code:`export const people = [{
  id: 0,
  name: 'Creola Katherine Johnson',
  profession: 'mathematician',
  accomplishment: 'spaceflight calculations',
  imageId: 'MK3eW3A'
}, {
  id: 1,
  name: 'Mario José Molina-Pasquel Henríquez',
  profession: 'chemist',
  accomplishment: 'discovery of Arctic ozone hole',
  imageId: 'mynHUSa'
}, {
  id: 2,
  name: 'Mohammad Abdus Salam',
  profession: 'physicist',
  accomplishment: 'electromagnetism theory',
  imageId: 'bE7W1ji'
}, {
  id: 3,
  name: 'Percy Lavon Julian',
  profession: 'chemist',
  accomplishment: 'pioneering cortisone drugs, steroids and birth control pills',
  imageId: 'IOjWm71'
}, {
  id: 4,
  name: 'Subrahmanyan Chandrasekhar',
  profession: 'astrophysicist',
  accomplishment: 'white dwarf star mass calculations',
  imageId: 'lrWQx8l'
}];`},{file:"src/utils.js",lang:"js",code:`export function getImageUrl(person) {
  return (
    'https://react.dev/images/docs/scientists/' +
    person.imageId +
    's.jpg'
  );
}`},{file:"styles.css",lang:"css",code:`ul { list-style-type: none; padding: 0px 10px; }
li {
  margin-bottom: 10px;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 20px;
  align-items: center;
}
img { width: 100px; height: 100px; border-radius: 50%; }`},{file:"src/App.js",lang:"js",code:`import { people } from './data.js';
import { getImageUrl } from './utils.js';

let chemists = [];
let everyoneElse = [];
people.forEach(person => {
  if (person.profession === 'chemist') {
    chemists.push(person);
  } else {
    everyoneElse.push(person);
  }
});

function ListSection({ title, people }) {
  return (
    <>
      <h2>{title}</h2>
      <ul>
        {people.map(person =>
          <li key={person.id}>
            <img
              src={getImageUrl(person)}
              alt={person.name}
            />
            <p>
              <b>{person.name}:</b>
              {' ' + person.profession + ' '}
              known for {person.accomplishment}
            </p>
          </li>
        )}
      </ul>
    </>
  );
}

export default function List() {
  return (
    <article>
      <h1>Scientists</h1>
      <ListSection
        title="Chemists"
        people={chemists}
      />
      <ListSection
        title="Everyone Else"
        people={everyoneElse}
      />
    </article>
  );
}`},{file:"src/data.js",lang:"js",code:`export const people = [{
  id: 0,
  name: 'Creola Katherine Johnson',
  profession: 'mathematician',
  accomplishment: 'spaceflight calculations',
  imageId: 'MK3eW3A'
}, {
  id: 1,
  name: 'Mario José Molina-Pasquel Henríquez',
  profession: 'chemist',
  accomplishment: 'discovery of Arctic ozone hole',
  imageId: 'mynHUSa'
}, {
  id: 2,
  name: 'Mohammad Abdus Salam',
  profession: 'physicist',
  accomplishment: 'electromagnetism theory',
  imageId: 'bE7W1ji'
}, {
  id: 3,
  name: 'Percy Lavon Julian',
  profession: 'chemist',
  accomplishment: 'pioneering cortisone drugs, steroids and birth control pills',
  imageId: 'IOjWm71'
}, {
  id: 4,
  name: 'Subrahmanyan Chandrasekhar',
  profession: 'astrophysicist',
  accomplishment: 'white dwarf star mass calculations',
  imageId: 'lrWQx8l'
}];`},{file:"src/utils.js",lang:"js",code:`export function getImageUrl(person) {
  return (
    'https://react.dev/images/docs/scientists/' +
    person.imageId +
    's.jpg'
  );
}`},{file:"styles.css",lang:"css",code:`ul { list-style-type: none; padding: 0px 10px; }
li {
  margin-bottom: 10px;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 20px;
  align-items: center;
}
img { width: 100px; height: 100px; border-radius: 50%; }`}]},{n:2,title:"Nested lists in one component",prompt:"<p>Make a list of recipes from this array! For each recipe in the array, display its name as an <code>&lt;h2&gt;</code> and list its ingredients in a <code>&lt;ul&gt;</code>.</p>",hint:"<p>This will require nesting two different <code>map</code> calls.</p>",files:[{file:"src/App.js",lang:"js",code:`import { recipes } from './data.js';

export default function RecipeList() {
  return (
    <div>
      <h1>Recipes</h1>
    </div>
  );
}`},{file:"src/data.js",lang:"js",code:`export const recipes = [{
  id: 'greek-salad',
  name: 'Greek Salad',
  ingredients: ['tomatoes', 'cucumber', 'onion', 'olives', 'feta']
}, {
  id: 'hawaiian-pizza',
  name: 'Hawaiian Pizza',
  ingredients: ['pizza crust', 'pizza sauce', 'mozzarella', 'ham', 'pineapple']
}, {
  id: 'hummus',
  name: 'Hummus',
  ingredients: ['chickpeas', 'olive oil', 'garlic cloves', 'lemon', 'tahini']
}];`}],answer:"<p>Here is one way you could go about it:</p><p>Each of the <code>recipes</code> already includes an <code>id</code> field, so that's what the outer loop uses for its <code>key</code>. There is no ID you could use to loop over ingredients. However, it's reasonable to assume that the same ingredient won't be listed twice within the same recipe, so its name can serve as a <code>key</code>. Alternatively, you could change the data structure to add IDs, or use index as a <code>key</code> (with the caveat that you can't safely reorder ingredients).</p>",answerFiles:[{file:"src/App.js",lang:"js",code:`import { recipes } from './data.js';

export default function RecipeList() {
  return (
    <div>
      <h1>Recipes</h1>
      {recipes.map(recipe =>
        <div key={recipe.id}>
          <h2>{recipe.name}</h2>
          <ul>
            {recipe.ingredients.map(ingredient =>
              <li key={ingredient}>
                {ingredient}
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}`},{file:"src/data.js",lang:"js",code:`export const recipes = [{
  id: 'greek-salad',
  name: 'Greek Salad',
  ingredients: ['tomatoes', 'cucumber', 'onion', 'olives', 'feta']
}, {
  id: 'hawaiian-pizza',
  name: 'Hawaiian Pizza',
  ingredients: ['pizza crust', 'pizza sauce', 'mozzarella', 'ham', 'pineapple']
}, {
  id: 'hummus',
  name: 'Hummus',
  ingredients: ['chickpeas', 'olive oil', 'garlic cloves', 'lemon', 'tahini']
}];`}]},{n:3,title:"Extracting a list item component",prompt:"<p>This <code>RecipeList</code> component contains two nested <code>map</code> calls. To simplify it, extract a <code>Recipe</code> component from it which will accept <code>id</code>, <code>name</code>, and <code>ingredients</code> props. Where do you place the outer <code>key</code> and why?</p>",hint:"",files:[{file:"src/App.js",lang:"js",code:`import { recipes } from './data.js';

export default function RecipeList() {
  return (
    <div>
      <h1>Recipes</h1>
      {recipes.map(recipe =>
        <div key={recipe.id}>
          <h2>{recipe.name}</h2>
          <ul>
            {recipe.ingredients.map(ingredient =>
              <li key={ingredient}>
                {ingredient}
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}`},{file:"src/data.js",lang:"js",code:`export const recipes = [{
  id: 'greek-salad',
  name: 'Greek Salad',
  ingredients: ['tomatoes', 'cucumber', 'onion', 'olives', 'feta']
}, {
  id: 'hawaiian-pizza',
  name: 'Hawaiian Pizza',
  ingredients: ['pizza crust', 'pizza sauce', 'mozzarella', 'ham', 'pineapple']
}, {
  id: 'hummus',
  name: 'Hummus',
  ingredients: ['chickpeas', 'olive oil', 'garlic cloves', 'lemon', 'tahini']
}];`}],answer:`<p>You can copy-paste the JSX from the outer <code>map</code> into a new <code>Recipe</code> component and return that JSX. Then you can change <code>recipe.name</code> to <code>name</code>, <code>recipe.id</code> to <code>id</code>, and so on, and pass them as props to the <code>Recipe</code>:</p><p>Here, <code>&lt;Recipe {...recipe} key={recipe.id} /&gt;</code> is a syntax shortcut saying "pass all properties of the <code>recipe</code> object as props to the <code>Recipe</code> component". You could also write each prop explicitly: <code>&lt;Recipe id={recipe.id} name={recipe.name} ingredients={recipe.ingredients} key={recipe.id} /&gt;</code>.</p><p><b>Note that the <code>key</code> is specified on the <code>&lt;Recipe&gt;</code> itself rather than on the root <code>&lt;div&gt;</code> returned from <code>Recipe</code>.</b> This is because this <code>key</code> is needed directly within the context of the surrounding array. Previously, you had an array of <code>&lt;div&gt;</code>s so each of them needed a <code>key</code>, but now you have an array of <code>&lt;Recipe&gt;</code>s. In other words, when you extract a component, don't forget to leave the <code>key</code> outside the JSX you copy and paste.</p>`,answerFiles:[{file:"App.js",lang:"js",code:`import { recipes } from './data.js';

function Recipe({ id, name, ingredients }) {
  return (
    <div>
      <h2>{name}</h2>
      <ul>
        {ingredients.map(ingredient =>
          <li key={ingredient}>
            {ingredient}
          </li>
        )}
      </ul>
    </div>
  );
}

export default function RecipeList() {
  return (
    <div>
      <h1>Recipes</h1>
      {recipes.map(recipe =>
        <Recipe {...recipe} key={recipe.id} />
      )}
    </div>
  );
}`},{file:"src/data.js",lang:"js",code:`export const recipes = [{
  id: 'greek-salad',
  name: 'Greek Salad',
  ingredients: ['tomatoes', 'cucumber', 'onion', 'olives', 'feta']
}, {
  id: 'hawaiian-pizza',
  name: 'Hawaiian Pizza',
  ingredients: ['pizza crust', 'pizza sauce', 'mozzarella', 'ham', 'pineapple']
}, {
  id: 'hummus',
  name: 'Hummus',
  ingredients: ['chickpeas', 'olive oil', 'garlic cloves', 'lemon', 'tahini']
}];`}]},{n:4,title:"List with a separator",prompt:`<p>This example renders a famous haiku by Tachibana Hokushi, with each line wrapped in a <code>&lt;p&gt;</code> tag. Your job is to insert an <code>&lt;hr /&gt;</code> separator between each paragraph. Your resulting structure should look like this:</p><pre class="chpre" data-lang="js"><code>&lt;article&gt;
  &lt;p&gt;I write, erase, rewrite&lt;/p&gt;
  &lt;hr /&gt;
  &lt;p&gt;Erase again, and then&lt;/p&gt;
  &lt;hr /&gt;
  &lt;p&gt;A poppy blooms.&lt;/p&gt;
&lt;/article&gt;</code></pre><p>A haiku only contains three lines, but your solution should work with any number of lines. Note that <code>&lt;hr /&gt;</code> elements only appear <i>between</i> the <code>&lt;p&gt;</code> elements, not in the beginning or the end!</p><p>(This is a rare case where index as a key is acceptable because a poem's lines will never reorder.)</p>`,hint:"<p>You'll either need to convert <code>map</code> to a manual loop, or use a Fragment.</p>",files:[{file:"App.js",lang:"js",code:`const poem = {
  lines: [
    'I write, erase, rewrite',
    'Erase again, and then',
    'A poppy blooms.'
  ]
};

export default function Poem() {
  return (
    <article>
      {poem.lines.map((line, index) =>
        <p key={index}>
          {line}
        </p>
      )}
    </article>
  );
}`},{file:"styles.css",lang:"css",code:`body {
  text-align: center;
}
p {
  font-family: Georgia, serif;
  font-size: 20px;
  font-style: italic;
}
hr {
  margin: 0 120px 0 120px;
  border: 1px dashed #45c3d8;
}`}],answer:"<p>You can write a manual loop, inserting <code>&lt;hr /&gt;</code> and <code>&lt;p&gt;...&lt;/p&gt;</code> into the output array as you go:</p><p>Using the original line index as a <code>key</code> doesn't work anymore because each separator and paragraph are now in the same array. However, you can give each of them a distinct key using a suffix, e.g. <code>key={i + '-text'}</code>.</p><p>Alternatively, you could render a collection of Fragments which contain <code>&lt;hr /&gt;</code> and <code>&lt;p&gt;...&lt;/p&gt;</code>. However, the <code>&lt;&gt;...&lt;/&gt;</code> shorthand syntax doesn't support passing keys, so you'd have to write <code>&lt;Fragment&gt;</code> explicitly:</p><p>Remember, Fragments (often written as <code>&lt;&gt; &lt;/&gt;</code>) let you group JSX nodes without adding extra <code>&lt;div&gt;</code>s!</p>",answerFiles:[{file:"App.js",lang:"js",code:`const poem = {
  lines: [
    'I write, erase, rewrite',
    'Erase again, and then',
    'A poppy blooms.'
  ]
};

export default function Poem() {
  let output = [];

  // Fill the output array
  poem.lines.forEach((line, i) => {
    output.push(
      <hr key={i + '-separator'} />
    );
    output.push(
      <p key={i + '-text'}>
        {line}
      </p>
    );
  });
  // Remove the first <hr />
  output.shift();

  return (
    <article>
      {output}
    </article>
  );
}`},{file:"styles.css",lang:"css",code:`body {
  text-align: center;
}
p {
  font-family: Georgia, serif;
  font-size: 20px;
  font-style: italic;
}
hr {
  margin: 0 120px 0 120px;
  border: 1px dashed #45c3d8;
}`},{file:"App.js",lang:"js",code:`import { Fragment } from 'react';

const poem = {
  lines: [
    'I write, erase, rewrite',
    'Erase again, and then',
    'A poppy blooms.'
  ]
};

export default function Poem() {
  return (
    <article>
      {poem.lines.map((line, i) =>
        <Fragment key={i}>
          {i > 0 && <hr />}
          <p>{line}</p>
        </Fragment>
      )}
    </article>
  );
}`},{file:"styles.css",lang:"css",code:`body {
  text-align: center;
}
p {
  font-family: Georgia, serif;
  font-size: 20px;
  font-style: italic;
}
hr {
  margin: 0 120px 0 120px;
  border: 1px dashed #45c3d8;
}`}]}]},"keeping-components-pure":{title:"Keeping Components Pure",chapter:"Describing the UI",part:"LEARN REACT",url:"https://react.dev/learn/keeping-components-pure",challenges:[{n:1,title:"Fix a broken clock",prompt:`<p>This component tries to set the <code>&lt;h1&gt;</code>'s CSS class to <code>"night"</code> during the time from midnight to six hours in the morning, and <code>"day"</code> at all other times. However, it doesn't work. Can you fix this component?</p><p>You can verify whether your solution works by temporarily changing the computer's timezone. When the current time is between midnight and six in the morning, the clock should have inverted colors!</p>`,hint:`<p>Rendering is a <i>calculation</i>, it shouldn't try to "do" things. Can you express the same idea differently?</p>`,files:[{file:"src/Clock.js active",lang:"js",code:`export default function Clock({ time }) {
  const hours = time.getHours();
  if (hours >= 0 && hours <= 6) {
    document.getElementById('time').className = 'night';
  } else {
    document.getElementById('time').className = 'day';
  }
  return (
    <h1 id="time">
      {time.toLocaleTimeString()}
    </h1>
  );
}`},{file:"src/App.js hidden",lang:"js",code:`import { useState, useEffect } from 'react';
import Clock from './Clock.js';

function useTime() {
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function App() {
  const time = useTime();
  return (
    <Clock time={time} />
  );
}`},{file:"styles.css",lang:"css",code:`body > * {
  width: 100%;
  height: 100%;
}
.day {
  background: #fff;
  color: #222;
}
.night {
  background: #222;
  color: #fff;
}`}],answer:"<p>You can fix this component by calculating the <code>className</code> and including it in the render output:</p><p>In this example, the side effect (modifying the DOM) was not necessary at all. You only needed to return JSX.</p>",answerFiles:[{file:"src/Clock.js active",lang:"js",code:`export default function Clock({ time }) {
  const hours = time.getHours();
  let className;
  if (hours >= 0 && hours <= 6) {
    className = 'night';
  } else {
    className = 'day';
  }
  return (
    <h1 className={className}>
      {time.toLocaleTimeString()}
    </h1>
  );
}`},{file:"src/App.js hidden",lang:"js",code:`import { useState, useEffect } from 'react';
import Clock from './Clock.js';

function useTime() {
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function App() {
  const time = useTime();
  return (
    <Clock time={time} />
  );
}`},{file:"styles.css",lang:"css",code:`body > * {
  width: 100%;
  height: 100%;
}
.day {
  background: #fff;
  color: #222;
}
.night {
  background: #222;
  color: #fff;
}`}]},{n:2,title:"Fix a broken profile",prompt:`<p>Two <code>Profile</code> components are rendered side by side with different data. Press "Collapse" on the first profile, and then "Expand" it. You'll notice that both profiles now show the same person. This is a bug.</p><p>Find the cause of the bug and fix it.</p>`,hint:"<p>The buggy code is in <code>Profile.js</code>. Make sure you read it all from top to bottom!</p>",files:[{file:"{expectedErrors: {'react-compiler': [7]}} src/Profile.js",lang:"js",code:`import Panel from './Panel.js';
import { getImageUrl } from './utils.js';

let currentPerson;

export default function Profile({ person }) {
  currentPerson = person;
  return (
    <Panel>
      <Header />
      <Avatar />
    </Panel>
  )
}

function Header() {
  return <h1>{currentPerson.name}</h1>;
}

function Avatar() {
  return (
    <img
      className="avatar"
      src={getImageUrl(currentPerson)}
      alt={currentPerson.name}
      width={50}
      height={50}
    />
  );
}`},{file:"src/Panel.js hidden",lang:"js",code:`import { useState } from 'react';

export default function Panel({ children }) {
  const [open, setOpen] = useState(true);
  return (
    <section className="panel">
      <button onClick={() => setOpen(!open)}>
        {open ? 'Collapse' : 'Expand'}
      </button>
      {open && children}
    </section>
  );
}`},{file:"src/App.js",lang:"js",code:`import Profile from './Profile.js';

export default function App() {
  return (
    <>
      <Profile person={{
        imageId: 'lrWQx8l',
        name: 'Subrahmanyan Chandrasekhar',
      }} />
      <Profile person={{
        imageId: 'MK3eW3A',
        name: 'Creola Katherine Johnson',
      }} />
    </>
  )
}`},{file:"src/utils.js hidden",lang:"js",code:`export function getImageUrl(person, size = 's') {
  return (
    'https://react.dev/images/docs/scientists/' +
    person.imageId +
    size +
    '.jpg'
  );
}`},{file:"styles.css",lang:"css",code:`.avatar { margin: 5px; border-radius: 50%; }
.panel {
  border: 1px solid #aaa;
  border-radius: 6px;
  margin-top: 20px;
  padding: 10px;
  width: 200px;
}
h1 { margin: 5px; font-size: 18px; }`}],answer:"<p>The problem is that the <code>Profile</code> component writes to a preexisting variable called <code>currentPerson</code>, and the <code>Header</code> and <code>Avatar</code> components read from it. This makes <i>all three of them</i> impure and difficult to predict.</p><p>To fix the bug, remove the <code>currentPerson</code> variable. Instead, pass all information from <code>Profile</code> to <code>Header</code> and <code>Avatar</code> via props. You'll need to add a <code>person</code> prop to both components and pass it all the way down.</p><p>Remember that React does not guarantee that component functions will execute in any particular order, so you can't communicate between them by setting variables. All communication must happen through props.</p>",answerFiles:[{file:"src/Profile.js active",lang:"js",code:`import Panel from './Panel.js';
import { getImageUrl } from './utils.js';

export default function Profile({ person }) {
  return (
    <Panel>
      <Header person={person} />
      <Avatar person={person} />
    </Panel>
  )
}

function Header({ person }) {
  return <h1>{person.name}</h1>;
}

function Avatar({ person }) {
  return (
    <img
      className="avatar"
      src={getImageUrl(person)}
      alt={person.name}
      width={50}
      height={50}
    />
  );
}`},{file:"src/Panel.js hidden",lang:"js",code:`import { useState } from 'react';

export default function Panel({ children }) {
  const [open, setOpen] = useState(true);
  return (
    <section className="panel">
      <button onClick={() => setOpen(!open)}>
        {open ? 'Collapse' : 'Expand'}
      </button>
      {open && children}
    </section>
  );
}`},{file:"src/App.js",lang:"js",code:`import Profile from './Profile.js';

export default function App() {
  return (
    <>
      <Profile person={{
        imageId: 'lrWQx8l',
        name: 'Subrahmanyan Chandrasekhar',
      }} />
      <Profile person={{
        imageId: 'MK3eW3A',
        name: 'Creola Katherine Johnson',
      }} />
    </>
  );
}`},{file:"src/utils.js hidden",lang:"js",code:`export function getImageUrl(person, size = 's') {
  return (
    'https://react.dev/images/docs/scientists/' +
    person.imageId +
    size +
    '.jpg'
  );
}`},{file:"styles.css",lang:"css",code:`.avatar { margin: 5px; border-radius: 50%; }
.panel {
  border: 1px solid #aaa;
  border-radius: 6px;
  margin-top: 20px;
  padding: 10px;
  width: 200px;
}
h1 { margin: 5px; font-size: 18px; }`}]},{n:3,title:"Fix a broken story tray",prompt:`<p>The CEO of your company is asking you to add "stories" to your online clock app, and you can't say no. You've written a <code>StoryTray</code> component that accepts a list of <code>stories</code>, followed by a "Create Story" placeholder.</p><p>You implemented the "Create Story" placeholder by pushing one more fake story at the end of the <code>stories</code> array that you receive as a prop. But for some reason, "Create Story" appears more than once. Fix the issue.</p>`,hint:"",files:[{file:"src/StoryTray.js active",lang:"js",code:`export default function StoryTray({ stories }) {
  stories.push({
    id: 'create',
    label: 'Create Story'
  });

  return (
    <ul>
      {stories.map(story => (
        <li key={story.id}>
          {story.label}
        </li>
      ))}
    </ul>
  );
}`},{file:"{expectedErrors: {'react-compiler': [16]}} src/App.js hidden",lang:"js",code:`import { useState, useEffect } from 'react';
import StoryTray from './StoryTray.js';

const initialStories = [
  {id: 0, label: "Ankit's Story" },
  {id: 1, label: "Taylor's Story" },
];

export default function App() {
  const [stories, setStories] = useState([...initialStories])
  const time = useTime();

  // HACK: Prevent the memory from growing forever while you read docs.
  // We're breaking our own rules here.
  if (stories.length > 100) {
    stories.length = 100;
  }

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        textAlign: 'center',
      }}
    >
      <h2>It is {time.toLocaleTimeString()} now.</h2>
      <StoryTray stories={stories} />
    </div>
  );
}

function useTime() {
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}`},{file:"styles.css",lang:"css",code:`ul {
  margin: 0;
  list-style-type: none;
}

li {
  border: 1px solid #aaa;
  border-radius: 6px;
  float: left;
  margin: 5px;
  margin-bottom: 20px;
  padding: 5px;
  width: 70px;
  height: 100px;
}`},{file:"sandbox.config.json hidden",lang:"js",code:`{
  "hardReloadOnChange": true
}`}],answer:`<p>Notice how whenever the clock updates, "Create Story" is added <i>twice</i>. This serves as a hint that we have a mutation during rendering--Strict Mode calls components twice to make these issues more noticeable.</p><p><code>StoryTray</code> function is not pure. By calling <code>push</code> on the received <code>stories</code> array (a prop!), it is mutating an object that was created <i>before</i> <code>StoryTray</code> started rendering. This makes it buggy and very difficult to predict.</p><p>The simplest fix is to not touch the array at all, and render "Create Story" separately:</p><p>Alternatively, you could create a _new_ array (by copying the existing one) before you push an item into it:</p><p>This keeps your mutation local and your rendering function pure. However, you still need to be careful: for example, if you tried to change any of the array's existing items, you'd have to clone those items too.</p><p>It is useful to remember which operations on arrays mutate them, and which don't. For example, <code>push</code>, <code>pop</code>, <code>reverse</code>, and <code>sort</code> will mutate the original array, but <code>slice</code>, <code>filter</code>, and <code>map</code> will create a new one.</p>`,answerFiles:[{file:"src/StoryTray.js active",lang:"js",code:`export default function StoryTray({ stories }) {
  return (
    <ul>
      {stories.map(story => (
        <li key={story.id}>
          {story.label}
        </li>
      ))}
      <li>Create Story</li>
    </ul>
  );
}`},{file:"{expectedErrors: {'react-compiler': [16]}} src/App.js hidden",lang:"js",code:`import { useState, useEffect } from 'react';
import StoryTray from './StoryTray.js';

const initialStories = [
  {id: 0, label: "Ankit's Story" },
  {id: 1, label: "Taylor's Story" },
];

export default function App() {
  const [stories, setStories] = useState([...initialStories])
  const time = useTime();

  // HACK: Prevent the memory from growing forever while you read docs.
  // We're breaking our own rules here.
  if (stories.length > 100) {
    stories.length = 100;
  }

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        textAlign: 'center',
      }}
    >
      <h2>It is {time.toLocaleTimeString()} now.</h2>
      <StoryTray stories={stories} />
    </div>
  );
}

function useTime() {
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}`},{file:"styles.css",lang:"css",code:`ul {
  margin: 0;
  list-style-type: none;
}

li {
  border: 1px solid #aaa;
  border-radius: 6px;
  float: left;
  margin: 5px;
  margin-bottom: 20px;
  padding: 5px;
  width: 70px;
  height: 100px;
}`},{file:"src/StoryTray.js active",lang:"js",code:`export default function StoryTray({ stories }) {
  // Copy the array!
  const storiesToDisplay = stories.slice();

  // Does not affect the original array:
  storiesToDisplay.push({
    id: 'create',
    label: 'Create Story'
  });

  return (
    <ul>
      {storiesToDisplay.map(story => (
        <li key={story.id}>
          {story.label}
        </li>
      ))}
    </ul>
  );
}`},{file:"{expectedErrors: {'react-compiler': [16]}} src/App.js hidden",lang:"js",code:`import { useState, useEffect } from 'react';
import StoryTray from './StoryTray.js';

const initialStories = [
  {id: 0, label: "Ankit's Story" },
  {id: 1, label: "Taylor's Story" },
];

export default function App() {
  const [stories, setStories] = useState([...initialStories])
  const time = useTime();

  // HACK: Prevent the memory from growing forever while you read docs.
  // We're breaking our own rules here.
  if (stories.length > 100) {
    stories.length = 100;
  }

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        textAlign: 'center',
      }}
    >
      <h2>It is {time.toLocaleTimeString()} now.</h2>
      <StoryTray stories={stories} />
    </div>
  );
}

function useTime() {
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}`},{file:"styles.css",lang:"css",code:`ul {
  margin: 0;
  list-style-type: none;
}

li {
  border: 1px solid #aaa;
  border-radius: 6px;
  float: left;
  margin: 5px;
  margin-bottom: 20px;
  padding: 5px;
  width: 70px;
  height: 100px;
}`}]}]},"understanding-your-ui-as-a-tree":{title:"Your UI as a Tree",chapter:"Describing the UI",part:"LEARN REACT",url:"https://react.dev/learn/understanding-your-ui-as-a-tree",challenges:[]},"adding-interactivity":{title:"Adding Interactivity",chapter:"Adding Interactivity",part:"LEARN REACT",url:"https://react.dev/learn/adding-interactivity",challenges:[]},"responding-to-events":{title:"Responding to Events",chapter:"Adding Interactivity",part:"LEARN REACT",url:"https://react.dev/learn/responding-to-events",challenges:[{n:1,title:"Fix an event handler",prompt:"<p>Clicking this button is supposed to switch the page background between white and black. However, nothing happens when you click it. Fix the problem. (Don't worry about the logic inside <code>handleClick</code>—that part is fine.)</p>",hint:"",files:[{file:"{expectedErrors: {'react-compiler': [5, 7]}}",lang:"js",code:`export default function LightSwitch() {
  function handleClick() {
    let bodyStyle = document.body.style;
    if (bodyStyle.backgroundColor === 'black') {
      bodyStyle.backgroundColor = 'white';
    } else {
      bodyStyle.backgroundColor = 'black';
    }
  }

  return (
    <button onClick={handleClick()}>
      Toggle the lights
    </button>
  );
}`}],answer:"<p>The problem is that <code>&lt;button onClick={handleClick()}&gt;</code> _calls_ the <code>handleClick</code> function while rendering instead of _passing_ it. Removing the <code>()</code> call so that it's <code>&lt;button onClick={handleClick}&gt;</code> fixes the issue:</p><p>Alternatively, you could wrap the call into another function, like <code>&lt;button onClick={() =&gt; handleClick()}&gt;</code>:</p>",answerFiles:[{file:"App.js",lang:"js",code:`export default function LightSwitch() {
  function handleClick() {
    let bodyStyle = document.body.style;
    if (bodyStyle.backgroundColor === 'black') {
      bodyStyle.backgroundColor = 'white';
    } else {
      bodyStyle.backgroundColor = 'black';
    }
  }

  return (
    <button onClick={handleClick}>
      Toggle the lights
    </button>
  );
}`},{file:"App.js",lang:"js",code:`export default function LightSwitch() {
  function handleClick() {
    let bodyStyle = document.body.style;
    if (bodyStyle.backgroundColor === 'black') {
      bodyStyle.backgroundColor = 'white';
    } else {
      bodyStyle.backgroundColor = 'black';
    }
  }

  return (
    <button onClick={() => handleClick()}>
      Toggle the lights
    </button>
  );
}`}]},{n:2,title:"Wire up the events",prompt:"<p>This <code>ColorSwitch</code> component renders a button. It's supposed to change the page color. Wire it up to the <code>onChangeColor</code> event handler prop it receives from the parent so that clicking the button changes the color.</p><p>After you do this, notice that clicking the button also increments the page click counter. Your colleague who wrote the parent component insists that <code>onChangeColor</code> does not increment any counters. What else might be happening? Fix it so that clicking the button <i>only</i> changes the color, and does _not_ increment the counter.</p>",hint:"",files:[{file:"src/ColorSwitch.js active",lang:"js",code:`export default function ColorSwitch({
  onChangeColor
}) {
  return (
    <button>
      Change color
    </button>
  );
}`},{file:"src/App.js hidden",lang:"js",code:`import { useState } from 'react';
import ColorSwitch from './ColorSwitch.js';

export default function App() {
  const [clicks, setClicks] = useState(0);

  function handleClickOutside() {
    setClicks(c => c + 1);
  }

  function getRandomLightColor() {
    let r = 150 + Math.round(100 * Math.random());
    let g = 150 + Math.round(100 * Math.random());
    let b = 150 + Math.round(100 * Math.random());
    return \`rgb(\${r}, \${g}, \${b})\`;
  }

  function handleChangeColor() {
    let bodyStyle = document.body.style;
    bodyStyle.backgroundColor = getRandomLightColor();
  }

  return (
    <div style={{ width: '100%', height: '100%' }} onClick={handleClickOutside}>
      <ColorSwitch onChangeColor={handleChangeColor} />
      <br />
      <br />
      <h2>Clicks on the page: {clicks}</h2>
    </div>
  );
}`}],answer:"<p>First, you need to add the event handler, like <code>&lt;button onClick={onChangeColor}&gt;</code>.</p><p>However, this introduces the problem of the incrementing counter. If <code>onChangeColor</code> does not do this, as your colleague insists, then the problem is that this event propagates up, and some handler above does it. To solve this problem, you need to stop the propagation. But don't forget that you should still call <code>onChangeColor</code>.</p>",answerFiles:[{file:"src/ColorSwitch.js active",lang:"js",code:`export default function ColorSwitch({
  onChangeColor
}) {
  return (
    <button onClick={e => {
      e.stopPropagation();
      onChangeColor();
    }}>
      Change color
    </button>
  );
}`},{file:"src/App.js hidden",lang:"js",code:`import { useState } from 'react';
import ColorSwitch from './ColorSwitch.js';

export default function App() {
  const [clicks, setClicks] = useState(0);

  function handleClickOutside() {
    setClicks(c => c + 1);
  }

  function getRandomLightColor() {
    let r = 150 + Math.round(100 * Math.random());
    let g = 150 + Math.round(100 * Math.random());
    let b = 150 + Math.round(100 * Math.random());
    return \`rgb(\${r}, \${g}, \${b})\`;
  }

  function handleChangeColor() {
    let bodyStyle = document.body.style;
    bodyStyle.backgroundColor = getRandomLightColor();
  }

  return (
    <div style={{ width: '100%', height: '100%' }} onClick={handleClickOutside}>
      <ColorSwitch onChangeColor={handleChangeColor} />
      <br />
      <br />
      <h2>Clicks on the page: {clicks}</h2>
    </div>
  );
}`}]}]},"state-a-components-memory":{title:"State: A Component's Memory",chapter:"Adding Interactivity",part:"LEARN REACT",url:"https://react.dev/learn/state-a-components-memory",challenges:[{n:1,title:"Complete the gallery",prompt:`<p>When you press "Next" on the last sculpture, the code crashes. Fix the logic to prevent the crash. You may do this by adding extra logic to event handler or by disabling the button when the action is not possible.</p><p>After fixing the crash, add a "Previous" button that shows the previous sculpture. It shouldn't crash on the first sculpture.</p>`,hint:"",files:[{file:"App.js",lang:"js",code:`import { useState } from 'react';
import { sculptureList } from './data.js';

export default function Gallery() {
  const [index, setIndex] = useState(0);
  const [showMore, setShowMore] = useState(false);

  function handleNextClick() {
    setIndex(index + 1);
  }

  function handleMoreClick() {
    setShowMore(!showMore);
  }

  let sculpture = sculptureList[index];
  return (
    <>
      <button onClick={handleNextClick}>
        Next
      </button>
      <h2>
        <i>{sculpture.name} </i>
        by {sculpture.artist}
      </h2>
      <h3>
        ({index + 1} of {sculptureList.length})
      </h3>
      <button onClick={handleMoreClick}>
        {showMore ? 'Hide' : 'Show'} details
      </button>
      {showMore && <p>{sculpture.description}</p>}
      <img
        src={sculpture.url}
        alt={sculpture.alt}
      />
    </>
  );
}`},{file:"src/data.js",lang:"js",code:`export const sculptureList = [{
  name: 'Homenaje a la Neurocirugía',
  artist: 'Marta Colvin Andrade',
  description: 'Although Colvin is predominantly known for abstract themes that allude to pre-Hispanic symbols, this gigantic sculpture, an homage to neurosurgery, is one of her most recognizable public art pieces.',
  url: 'https://react.dev/images/docs/scientists/Mx7dA2Y.jpg',
  alt: 'A bronze statue of two crossed hands delicately holding a human brain in their fingertips.'
}, {
  name: 'Floralis Genérica',
  artist: 'Eduardo Catalano',
  description: 'This enormous (75 ft. or 23m) silver flower is located in Buenos Aires. It is designed to move, closing its petals in the evening or when strong winds blow and opening them in the morning.',
  url: 'https://react.dev/images/docs/scientists/ZF6s192m.jpg',
  alt: 'A gigantic metallic flower sculpture with reflective mirror-like petals and strong stamens.'
}, {
  name: 'Eternal Presence',
  artist: 'John Woodrow Wilson',
  description: 'Wilson was known for his preoccupation with equality, social justice, as well as the essential and spiritual qualities of humankind. This massive (7ft. or 2,13m) bronze represents what he described as "a symbolic Black presence infused with a sense of universal humanity."',
  url: 'https://react.dev/images/docs/scientists/aTtVpES.jpg',
  alt: 'The sculpture depicting a human head seems ever-present and solemn. It radiates calm and serenity.'
}, {
  name: 'Moai',
  artist: 'Unknown Artist',
  description: 'Located on the Easter Island, there are 1,000 moai, or extant monumental statues, created by the early Rapa Nui people, which some believe represented deified ancestors.',
  url: 'https://react.dev/images/docs/scientists/RCwLEoQm.jpg',
  alt: 'Three monumental stone busts with the heads that are disproportionately large with somber faces.'
}, {
  name: 'Blue Nana',
  artist: 'Niki de Saint Phalle',
  description: 'The Nanas are triumphant creatures, symbols of femininity and maternity. Initially, Saint Phalle used fabric and found objects for the Nanas, and later on introduced polyester to achieve a more vibrant effect.',
  url: 'https://react.dev/images/docs/scientists/Sd1AgUOm.jpg',
  alt: 'A large mosaic sculpture of a whimsical dancing female figure in a colorful costume emanating joy.'
}, {
  name: 'Ultimate Form',
  artist: 'Barbara Hepworth',
  description: 'This abstract bronze sculpture is a part of The Family of Man series located at Yorkshire Sculpture Park. Hepworth chose not to create literal representations of the world but developed abstract forms inspired by people and landscapes.',
  url: 'https://react.dev/images/docs/scientists/2heNQDcm.jpg',
  alt: 'A tall sculpture made of three elements stacked on each other reminding of a human figure.'
}, {
  name: 'Cavaliere',
  artist: 'Lamidi Olonade Fakeye',
  description: "Descended from four generations of woodcarvers, Fakeye's work blended traditional and contemporary Yoruba themes.",
  url: 'https://react.dev/images/docs/scientists/wIdGuZwm.png',
  alt: 'An intricate wood sculpture of a warrior with a focused face on a horse adorned with patterns.'
}, {
  name: 'Big Bellies',
  artist: 'Alina Szapocznikow',
  description: "Szapocznikow is known for her sculptures of the fragmented body as a metaphor for the fragility and impermanence of youth and beauty. This sculpture depicts two very realistic large bellies stacked on top of each other, each around five feet (1,5m) tall.",
  url: 'https://react.dev/images/docs/scientists/AlHTAdDm.jpg',
  alt: 'The sculpture reminds a cascade of folds, quite different from bellies in classical sculptures.'
}, {
  name: 'Terracotta Army',
  artist: 'Unknown Artist',
  description: 'The Terracotta Army is a collection of terracotta sculptures depicting the armies of Qin Shi Huang, the first Emperor of China. The army consisted of more than 8,000 soldiers, 130 chariots with 520 horses, and 150 cavalry horses.',
  url: 'https://react.dev/images/docs/scientists/HMFmH6m.jpg',
  alt: '12 terracotta sculptures of solemn warriors, each with a unique facial expression and armor.'
}, {
  name: 'Lunar Landscape',
  artist: 'Louise Nevelson',
  description: 'Nevelson was known for scavenging objects from New York City debris, which she would later assemble into monumental constructions. In this one, she used disparate parts like a bedpost, juggling pin, and seat fragment, nailing and gluing them into boxes that reflect the influence of Cubism’s geometric abstraction of space and form.',
  url: 'https://react.dev/images/docs/scientists/rN7hY6om.jpg',
  alt: 'A black matte sculpture where the individual elements are initially indistinguishable.'
}, {
  name: 'Aureole',
  artist: 'Ranjani Shettar',
  description: 'Shettar merges the traditional and the modern, the natural and the industrial. Her art focuses on the relationship between man and nature. Her work was described as compelling both abstractly and figuratively, gravity defying, and a "fine synthesis of unlikely materials."',
  url: 'https://react.dev/images/docs/scientists/okTpbHhm.jpg',
  alt: 'A pale wire-like sculpture mounted on concrete wall and descending on the floor. It appears light.'
}, {
  name: 'Hippos',
  artist: 'Taipei Zoo',
  description: 'The Taipei Zoo commissioned a Hippo Square featuring submerged hippos at play.',
  url: 'https://react.dev/images/docs/scientists/6o5Vuyu.jpg',
  alt: 'A group of bronze hippo sculptures emerging from the sett sidewalk as if they were swimming.'
}];`},{file:"styles.css",lang:"css",code:`button { display: block; margin-bottom: 10px; }
.Page > * {
  float: left;
  width: 50%;
  padding: 10px;
}
h2 { margin-top: 10px; margin-bottom: 0; }
h3 {
  margin-top: 5px;
  font-weight: normal;
  font-size: 100%;
}
img { width: 120px; height: 120px; }`}],answer:'<p>This adds a guarding condition inside both event handlers and disables the buttons when needed:</p><p>Notice how <code>hasPrev</code> and <code>hasNext</code> are used <i>both</i> for the returned JSX and inside the event handlers! This handy pattern works because event handler functions <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures" target="_blank" rel="noopener noreferrer">"close over"</a> any variables declared while rendering.</p>',answerFiles:[{file:"App.js",lang:"js",code:`import { useState } from 'react';
import { sculptureList } from './data.js';

export default function Gallery() {
  const [index, setIndex] = useState(0);
  const [showMore, setShowMore] = useState(false);

  let hasPrev = index > 0;
  let hasNext = index < sculptureList.length - 1;

  function handlePrevClick() {
    if (hasPrev) {
      setIndex(index - 1);
    }
  }

  function handleNextClick() {
    if (hasNext) {
      setIndex(index + 1);
    }
  }

  function handleMoreClick() {
    setShowMore(!showMore);
  }

  let sculpture = sculptureList[index];
  return (
    <>
      <button
        onClick={handlePrevClick}
        disabled={!hasPrev}
      >
        Previous
      </button>
      <button
        onClick={handleNextClick}
        disabled={!hasNext}
      >
        Next
      </button>
      <h2>
        <i>{sculpture.name} </i>
        by {sculpture.artist}
      </h2>
      <h3>
        ({index + 1} of {sculptureList.length})
      </h3>
      <button onClick={handleMoreClick}>
        {showMore ? 'Hide' : 'Show'} details
      </button>
      {showMore && <p>{sculpture.description}</p>}
      <img
        src={sculpture.url}
        alt={sculpture.alt}
      />
    </>
  );
}`},{file:"src/data.js hidden",lang:"js",code:`export const sculptureList = [{
  name: 'Homenaje a la Neurocirugía',
  artist: 'Marta Colvin Andrade',
  description: 'Although Colvin is predominantly known for abstract themes that allude to pre-Hispanic symbols, this gigantic sculpture, an homage to neurosurgery, is one of her most recognizable public art pieces.',
  url: 'https://react.dev/images/docs/scientists/Mx7dA2Y.jpg',
  alt: 'A bronze statue of two crossed hands delicately holding a human brain in their fingertips.'
}, {
  name: 'Floralis Genérica',
  artist: 'Eduardo Catalano',
  description: 'This enormous (75 ft. or 23m) silver flower is located in Buenos Aires. It is designed to move, closing its petals in the evening or when strong winds blow and opening them in the morning.',
  url: 'https://react.dev/images/docs/scientists/ZF6s192m.jpg',
  alt: 'A gigantic metallic flower sculpture with reflective mirror-like petals and strong stamens.'
}, {
  name: 'Eternal Presence',
  artist: 'John Woodrow Wilson',
  description: 'Wilson was known for his preoccupation with equality, social justice, as well as the essential and spiritual qualities of humankind. This massive (7ft. or 2,13m) bronze represents what he described as "a symbolic Black presence infused with a sense of universal humanity."',
  url: 'https://react.dev/images/docs/scientists/aTtVpES.jpg',
  alt: 'The sculpture depicting a human head seems ever-present and solemn. It radiates calm and serenity.'
}, {
  name: 'Moai',
  artist: 'Unknown Artist',
  description: 'Located on the Easter Island, there are 1,000 moai, or extant monumental statues, created by the early Rapa Nui people, which some believe represented deified ancestors.',
  url: 'https://react.dev/images/docs/scientists/RCwLEoQm.jpg',
  alt: 'Three monumental stone busts with the heads that are disproportionately large with somber faces.'
}, {
  name: 'Blue Nana',
  artist: 'Niki de Saint Phalle',
  description: 'The Nanas are triumphant creatures, symbols of femininity and maternity. Initially, Saint Phalle used fabric and found objects for the Nanas, and later on introduced polyester to achieve a more vibrant effect.',
  url: 'https://react.dev/images/docs/scientists/Sd1AgUOm.jpg',
  alt: 'A large mosaic sculpture of a whimsical dancing female figure in a colorful costume emanating joy.'
}, {
  name: 'Ultimate Form',
  artist: 'Barbara Hepworth',
  description: 'This abstract bronze sculpture is a part of The Family of Man series located at Yorkshire Sculpture Park. Hepworth chose not to create literal representations of the world but developed abstract forms inspired by people and landscapes.',
  url: 'https://react.dev/images/docs/scientists/2heNQDcm.jpg',
  alt: 'A tall sculpture made of three elements stacked on each other reminding of a human figure.'
}, {
  name: 'Cavaliere',
  artist: 'Lamidi Olonade Fakeye',
  description: "Descended from four generations of woodcarvers, Fakeye's work blended traditional and contemporary Yoruba themes.",
  url: 'https://react.dev/images/docs/scientists/wIdGuZwm.png',
  alt: 'An intricate wood sculpture of a warrior with a focused face on a horse adorned with patterns.'
}, {
  name: 'Big Bellies',
  artist: 'Alina Szapocznikow',
  description: "Szapocznikow is known for her sculptures of the fragmented body as a metaphor for the fragility and impermanence of youth and beauty. This sculpture depicts two very realistic large bellies stacked on top of each other, each around five feet (1,5m) tall.",
  url: 'https://react.dev/images/docs/scientists/AlHTAdDm.jpg',
  alt: 'The sculpture reminds a cascade of folds, quite different from bellies in classical sculptures.'
}, {
  name: 'Terracotta Army',
  artist: 'Unknown Artist',
  description: 'The Terracotta Army is a collection of terracotta sculptures depicting the armies of Qin Shi Huang, the first Emperor of China. The army consisted of more than 8,000 soldiers, 130 chariots with 520 horses, and 150 cavalry horses.',
  url: 'https://react.dev/images/docs/scientists/HMFmH6m.jpg',
  alt: '12 terracotta sculptures of solemn warriors, each with a unique facial expression and armor.'
}, {
  name: 'Lunar Landscape',
  artist: 'Louise Nevelson',
  description: 'Nevelson was known for scavenging objects from New York City debris, which she would later assemble into monumental constructions. In this one, she used disparate parts like a bedpost, juggling pin, and seat fragment, nailing and gluing them into boxes that reflect the influence of Cubism’s geometric abstraction of space and form.',
  url: 'https://react.dev/images/docs/scientists/rN7hY6om.jpg',
  alt: 'A black matte sculpture where the individual elements are initially indistinguishable.'
}, {
  name: 'Aureole',
  artist: 'Ranjani Shettar',
  description: 'Shettar merges the traditional and the modern, the natural and the industrial. Her art focuses on the relationship between man and nature. Her work was described as compelling both abstractly and figuratively, gravity defying, and a "fine synthesis of unlikely materials."',
  url: 'https://react.dev/images/docs/scientists/okTpbHhm.jpg',
  alt: 'A pale wire-like sculpture mounted on concrete wall and descending on the floor. It appears light.'
}, {
  name: 'Hippos',
  artist: 'Taipei Zoo',
  description: 'The Taipei Zoo commissioned a Hippo Square featuring submerged hippos at play.',
  url: 'https://react.dev/images/docs/scientists/6o5Vuyu.jpg',
  alt: 'A group of bronze hippo sculptures emerging from the sett sidewalk as if they were swimming.'
}];`},{file:"styles.css",lang:"css",code:`button { display: block; margin-bottom: 10px; }
.Page > * {
  float: left;
  width: 50%;
  padding: 10px;
}
h2 { margin-top: 10px; margin-bottom: 0; }
h3 {
  margin-top: 5px;
  font-weight: normal;
  font-size: 100%;
}
img { width: 120px; height: 120px; }`}]},{n:2,title:"Fix stuck form inputs",prompt:`<p>When you type into the input fields, nothing appears. It's like the input values are "stuck" with empty strings. The <code>value</code> of the first <code>&lt;input&gt;</code> is set to always match the <code>firstName</code> variable, and the <code>value</code> for the second <code>&lt;input&gt;</code> is set to always match the <code>lastName</code> variable. This is correct. Both inputs have <code>onChange</code> event handlers, which try to update the variables based on the latest user input (<code>e.target.value</code>). However, the variables don't seem to "remember" their values between re-renders. Fix this by using state variables instead.</p>`,hint:"",files:[{file:"{expectedErrors: {'react-compiler': [6]}}",lang:"js",code:`export default function Form() {
  let firstName = '';
  let lastName = '';

  function handleFirstNameChange(e) {
    firstName = e.target.value;
  }

  function handleLastNameChange(e) {
    lastName = e.target.value;
  }

  function handleReset() {
    firstName = '';
    lastName = '';
  }

  return (
    <form onSubmit={e => e.preventDefault()}>
      <input
        placeholder="First name"
        value={firstName}
        onChange={handleFirstNameChange}
      />
      <input
        placeholder="Last name"
        value={lastName}
        onChange={handleLastNameChange}
      />
      <h1>Hi, {firstName} {lastName}</h1>
      <button onClick={handleReset}>Reset</button>
    </form>
  );
}`},{file:"styles.css",lang:"css",code:"h1 { margin-top: 10px; }"}],answer:"<p>First, import <code>useState</code> from React. Then replace <code>firstName</code> and <code>lastName</code> with state variables declared by calling <code>useState</code>. Finally, replace every <code>firstName = ...</code> assignment with <code>setFirstName(...)</code>, and do the same for <code>lastName</code>. Don't forget to update <code>handleReset</code> too so that the reset button works.</p>",answerFiles:[{file:"App.js",lang:"js",code:`import { useState } from 'react';

export default function Form() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  function handleFirstNameChange(e) {
    setFirstName(e.target.value);
  }

  function handleLastNameChange(e) {
    setLastName(e.target.value);
  }

  function handleReset() {
    setFirstName('');
    setLastName('');
  }

  return (
    <form onSubmit={e => e.preventDefault()}>
      <input
        placeholder="First name"
        value={firstName}
        onChange={handleFirstNameChange}
      />
      <input
        placeholder="Last name"
        value={lastName}
        onChange={handleLastNameChange}
      />
      <h1>Hi, {firstName} {lastName}</h1>
      <button onClick={handleReset}>Reset</button>
    </form>
  );
}`},{file:"styles.css",lang:"css",code:"h1 { margin-top: 10px; }"}]},{n:3,title:"Fix a crash",prompt:`<p>Here is a small form that is supposed to let the user leave some feedback. When the feedback is submitted, it's supposed to display a thank-you message. However, it crashes with an error message saying "Rendered fewer hooks than expected". Can you spot the mistake and fix it?</p>`,hint:"<p>Are there any limitations on _where_ Hooks may be called? Does this component break any rules? Check if there are any comments disabling the linter checks--this is where the bugs often hide!</p>",files:[{file:"{expectedErrors: {'react-compiler': [9]}}",lang:"js",code:`import { useState } from 'react';

export default function FeedbackForm() {
  const [isSent, setIsSent] = useState(false);
  if (isSent) {
    return <h1>Thank you!</h1>;
  } else {
    // eslint-disable-next-line
    const [message, setMessage] = useState('');
    return (
      <form onSubmit={e => {
        e.preventDefault();
        alert(\`Sending: "\${message}"\`);
        setIsSent(true);
      }}>
        <textarea
          placeholder="Message"
          value={message}
          onChange={e => setMessage(e.target.value)}
        />
        <br />
        <button type="submit">Send</button>
      </form>
    );
  }
}`}],answer:`<p>Hooks can only be called at the top level of the component function. Here, the first <code>isSent</code> definition follows this rule, but the <code>message</code> definition is nested in a condition.</p><p>Move it out of the condition to fix the issue:</p><p>Remember, Hooks must be called unconditionally and always in the same order!</p><p>You could also remove the unnecessary <code>else</code> branch to reduce the nesting. However, it's still important that all calls to Hooks happen <i>before</i> the first <code>return</code>.</p><p>Try moving the second <code>useState</code> call after the <code>if</code> condition and notice how this breaks it again.</p><p>If your linter is <a href="/learn/editor-setup#linting" target="_blank" rel="noopener noreferrer">configured for React</a>, you should see a lint error when you make a mistake like this. If you don't see an error when you try the faulty code locally, you need to set up linting for your project.</p>`,answerFiles:[{file:"App.js",lang:"js",code:`import { useState } from 'react';

export default function FeedbackForm() {
  const [isSent, setIsSent] = useState(false);
  const [message, setMessage] = useState('');

  if (isSent) {
    return <h1>Thank you!</h1>;
  } else {
    return (
      <form onSubmit={e => {
        e.preventDefault();
        alert(\`Sending: "\${message}"\`);
        setIsSent(true);
      }}>
        <textarea
          placeholder="Message"
          value={message}
          onChange={e => setMessage(e.target.value)}
        />
        <br />
        <button type="submit">Send</button>
      </form>
    );
  }
}`},{file:"App.js",lang:"js",code:`import { useState } from 'react';

export default function FeedbackForm() {
  const [isSent, setIsSent] = useState(false);
  const [message, setMessage] = useState('');

  if (isSent) {
    return <h1>Thank you!</h1>;
  }

  return (
    <form onSubmit={e => {
      e.preventDefault();
      alert(\`Sending: "\${message}"\`);
      setIsSent(true);
    }}>
      <textarea
        placeholder="Message"
        value={message}
        onChange={e => setMessage(e.target.value)}
      />
      <br />
      <button type="submit">Send</button>
    </form>
  );
}`}]},{n:4,title:"Remove unnecessary state",prompt:`<p>When the button is clicked, this example should ask for the user's name and then display an alert greeting them. You tried to use state to keep the name, but for some reason the first time it shows "Hello, !", and then "Hello, [name]!" with the previous input every time after.</p><p>To fix this code, remove the unnecessary state variable. (We will discuss about <a href="/learn/state-as-a-snapshot" target="_blank" rel="noopener noreferrer">why this didn't work</a> later.)</p><p>Can you explain why this state variable was unnecessary?</p>`,hint:"",files:[{file:"App.js",lang:"js",code:`import { useState } from 'react';

export default function FeedbackForm() {
  const [name, setName] = useState('');

  function handleClick() {
    setName(prompt('What is your name?'));
    alert(\`Hello, \${name}!\`);
  }

  return (
    <button onClick={handleClick}>
      Greet
    </button>
  );
}`}],answer:"<p>Here is a fixed version that uses a regular <code>name</code> variable declared in the function that needs it:</p><p>A state variable is only necessary to keep information between re-renders of a component. Within a single event handler, a regular variable will do fine. Don't introduce state variables when a regular variable works well.</p>",answerFiles:[{file:"App.js",lang:"js",code:`export default function FeedbackForm() {
  function handleClick() {
    const name = prompt('What is your name?');
    alert(\`Hello, \${name}!\`);
  }

  return (
    <button onClick={handleClick}>
      Greet
    </button>
  );
}`}]}]},"render-and-commit":{title:"Render and Commit",chapter:"Adding Interactivity",part:"LEARN REACT",url:"https://react.dev/learn/render-and-commit",challenges:[]},"state-as-a-snapshot":{title:"State as a Snapshot",chapter:"Adding Interactivity",part:"LEARN REACT",url:"https://react.dev/learn/state-as-a-snapshot",challenges:[{n:1,title:"Implement a traffic light",prompt:'<p>Here is a crosswalk light component that toggles when the button is pressed:</p><p>Add an <code>alert</code> to the click handler. When the light is green and says "Walk", clicking the button should say "Stop is next". When the light is red and says "Stop", clicking the button should say "Walk is next".</p><p>Does it make a difference whether you put the <code>alert</code> before or after the <code>setWalk</code> call?</p>',hint:"",files:[{file:"App.js",lang:"js",code:`import { useState } from 'react';

export default function TrafficLight() {
  const [walk, setWalk] = useState(true);

  function handleClick() {
    setWalk(!walk);
  }

  return (
    <>
      <button onClick={handleClick}>
        Change to {walk ? 'Stop' : 'Walk'}
      </button>
      <h1 style={{
        color: walk ? 'darkgreen' : 'darkred'
      }}>
        {walk ? 'Walk' : 'Stop'}
      </h1>
    </>
  );
}`},{file:"styles.css",lang:"css",code:"h1 { margin-top: 20px; }"}],answer:`<p>Your <code>alert</code> should look like this:</p><p>Whether you put it before or after the <code>setWalk</code> call makes no difference. That render's value of <code>walk</code> is fixed. Calling <code>setWalk</code> will only change it for the <i>next</i> render, but will not affect the event handler from the previous render.</p><p>This line might seem counter-intuitive at first:</p><pre class="chpre" data-lang="js"><code>alert(walk ? 'Stop is next' : 'Walk is next');</code></pre><p>But it makes sense if you read it as: "If the traffic light shows 'Walk now', the message should say 'Stop is next.'" The <code>walk</code> variable inside your event handler matches that render's value of <code>walk</code> and does not change.</p><p>You can verify that this is correct by applying the substitution method. When <code>walk</code> is <code>true</code>, you get:</p><pre class="chpre" data-lang="js"><code>&lt;button onClick={() =&gt; {
  setWalk(false);
  alert('Stop is next');
}}&gt;
  Change to Stop
&lt;/button&gt;
&lt;h1 style={{color: 'darkgreen'}}&gt;
  Walk
&lt;/h1&gt;</code></pre><p>So clicking "Change to Stop" queues a render with <code>walk</code> set to <code>false</code>, and alerts "Stop is next".</p>`,answerFiles:[{file:"App.js",lang:"js",code:`import { useState } from 'react';

export default function TrafficLight() {
  const [walk, setWalk] = useState(true);

  function handleClick() {
    setWalk(!walk);
    alert(walk ? 'Stop is next' : 'Walk is next');
  }

  return (
    <>
      <button onClick={handleClick}>
        Change to {walk ? 'Stop' : 'Walk'}
      </button>
      <h1 style={{
        color: walk ? 'darkgreen' : 'darkred'
      }}>
        {walk ? 'Walk' : 'Stop'}
      </h1>
    </>
  );
}`},{file:"styles.css",lang:"css",code:"h1 { margin-top: 20px; }"}]}]},"queueing-a-series-of-state-updates":{title:"Queueing a Series of State Updates",chapter:"Adding Interactivity",part:"LEARN REACT",url:"https://react.dev/learn/queueing-a-series-of-state-updates",challenges:[{n:1,title:"Fix a request counter",prompt:`<p>You're working on an art marketplace app that lets the user submit multiple orders for an art item at the same time. Each time the user presses the "Buy" button, the "Pending" counter should increase by one. After three seconds, the "Pending" counter should decrease, and the "Completed" counter should increase.</p><p>However, the "Pending" counter does not behave as intended. When you press "Buy", it decreases to <code>-1</code> (which should not be possible!). And if you click fast twice, both counters seem to behave unpredictably.</p><p>Why does this happen? Fix both counters.</p>`,hint:"",files:[{file:"App.js",lang:"js",code:`import { useState } from 'react';

export default function RequestTracker() {
  const [pending, setPending] = useState(0);
  const [completed, setCompleted] = useState(0);

  async function handleClick() {
    setPending(pending + 1);
    await delay(3000);
    setPending(pending - 1);
    setCompleted(completed + 1);
  }

  return (
    <>
      <h3>
        Pending: {pending}
      </h3>
      <h3>
        Completed: {completed}
      </h3>
      <button onClick={handleClick}>
        Buy
      </button>
    </>
  );
}

function delay(ms) {
  return new Promise(resolve => {
    setTimeout(resolve, ms);
  });
}`}],answer:"<p>Inside the <code>handleClick</code> event handler, the values of <code>pending</code> and <code>completed</code> correspond to what they were at the time of the click event. For the first render, <code>pending</code> was <code>0</code>, so <code>setPending(pending - 1)</code> becomes <code>setPending(-1)</code>, which is wrong. Since you want to <i>increment</i> or <i>decrement</i> the counters, rather than set them to a concrete value determined during the click, you can instead pass the updater functions:</p><p>This ensures that when you increment or decrement a counter, you do it in relation to its <i>latest</i> state rather than what the state was at the time of the click.</p>",answerFiles:[{file:"App.js",lang:"js",code:`import { useState } from 'react';

export default function RequestTracker() {
  const [pending, setPending] = useState(0);
  const [completed, setCompleted] = useState(0);

  async function handleClick() {
    setPending(p => p + 1);
    await delay(3000);
    setPending(p => p - 1);
    setCompleted(c => c + 1);
  }

  return (
    <>
      <h3>
        Pending: {pending}
      </h3>
      <h3>
        Completed: {completed}
      </h3>
      <button onClick={handleClick}>
        Buy
      </button>
    </>
  );
}

function delay(ms) {
  return new Promise(resolve => {
    setTimeout(resolve, ms);
  });
}`}]},{n:2,title:"Implement the state queue yourself",prompt:"<p>In this challenge, you will reimplement a tiny part of React from scratch! It's not as hard as it sounds.</p><p>Scroll through the sandbox preview. Notice that it shows <b>four test cases.</b> They correspond to the examples you've seen earlier on this page. Your task is to implement the <code>getFinalState</code> function so that it returns the correct result for each of those cases. If you implement it correctly, all four tests should pass.</p><p>You will receive two arguments: <code>baseState</code> is the initial state (like <code>0</code>), and the <code>queue</code> is an array which contains a mix of numbers (like <code>5</code>) and updater functions (like <code>n =&gt; n + 1</code>) in the order they were added.</p><p>Your task is to return the final state, just like the tables on this page show!</p>",hint:`<p>If you're feeling stuck, start with this code structure:</p><pre class="chpre" data-lang="js"><code>export function getFinalState(baseState, queue) {
  let finalState = baseState;

  for (let update of queue) {
    if (typeof update === 'function') {
      // TODO: apply the updater function
    } else {
      // TODO: replace the state
    }
  }

  return finalState;
}</code></pre><p>Fill out the missing lines!</p>`,files:[{file:"src/processQueue.js active",lang:"js",code:`export function getFinalState(baseState, queue) {
  let finalState = baseState;

  // TODO: do something with the queue...

  return finalState;
}`},{file:"src/App.js",lang:"js",code:`import { getFinalState } from './processQueue.js';

function increment(n) {
  return n + 1;
}
increment.toString = () => 'n => n+1';

export default function App() {
  return (
    <>
      <TestCase
        baseState={0}
        queue={[1, 1, 1]}
        expected={1}
      />
      <hr />
      <TestCase
        baseState={0}
        queue={[
          increment,
          increment,
          increment
        ]}
        expected={3}
      />
      <hr />
      <TestCase
        baseState={0}
        queue={[
          5,
          increment,
        ]}
        expected={6}
      />
      <hr />
      <TestCase
        baseState={0}
        queue={[
          5,
          increment,
          42,
        ]}
        expected={42}
      />
    </>
  );
}

function TestCase({
  baseState,
  queue,
  expected
}) {
  const actual = getFinalState(baseState, queue);
  return (
    <>
      <p>Base state: <b>{baseState}</b></p>
      <p>Queue: <b>[{queue.join(', ')}]</b></p>
      <p>Expected result: <b>{expected}</b></p>
      <p style={{
        color: actual === expected ?
          'green' :
          'red'
      }}>
        Your result: <b>{actual}</b>
        {' '}
        ({actual === expected ?
          'correct' :
          'wrong'
        })
      </p>
    </>
  );
}`}],answer:"<p>This is the exact algorithm described on this page that React uses to calculate the final state:</p><p>Now you know how this part of React works!</p>",answerFiles:[{file:"src/processQueue.js active",lang:"js",code:`export function getFinalState(baseState, queue) {
  let finalState = baseState;

  for (let update of queue) {
    if (typeof update === 'function') {
      // Apply the updater function.
      finalState = update(finalState);
    } else {
      // Replace the next state.
      finalState = update;
    }
  }

  return finalState;
}`},{file:"src/App.js",lang:"js",code:`import { getFinalState } from './processQueue.js';

function increment(n) {
  return n + 1;
}
increment.toString = () => 'n => n+1';

export default function App() {
  return (
    <>
      <TestCase
        baseState={0}
        queue={[1, 1, 1]}
        expected={1}
      />
      <hr />
      <TestCase
        baseState={0}
        queue={[
          increment,
          increment,
          increment
        ]}
        expected={3}
      />
      <hr />
      <TestCase
        baseState={0}
        queue={[
          5,
          increment,
        ]}
        expected={6}
      />
      <hr />
      <TestCase
        baseState={0}
        queue={[
          5,
          increment,
          42,
        ]}
        expected={42}
      />
    </>
  );
}

function TestCase({
  baseState,
  queue,
  expected
}) {
  const actual = getFinalState(baseState, queue);
  return (
    <>
      <p>Base state: <b>{baseState}</b></p>
      <p>Queue: <b>[{queue.join(', ')}]</b></p>
      <p>Expected result: <b>{expected}</b></p>
      <p style={{
        color: actual === expected ?
          'green' :
          'red'
      }}>
        Your result: <b>{actual}</b>
        {' '}
        ({actual === expected ?
          'correct' :
          'wrong'
        })
      </p>
    </>
  );
}`}]}]},"updating-objects-in-state":{title:"Updating Objects in State",chapter:"Adding Interactivity",part:"LEARN REACT",url:"https://react.dev/learn/updating-objects-in-state",challenges:[{n:1,title:"Fix incorrect state updates",prompt:'<p>This form has a few bugs. Click the button that increases the score a few times. Notice that it does not increase. Then edit the first name, and notice that the score has suddenly "caught up" with your changes. Finally, edit the last name, and notice that the score has disappeared completely.</p><p>Your task is to fix all of these bugs. As you fix them, explain why each of them happens.</p>',hint:"",files:[{file:"{expectedErrors: {'react-compiler': [11]}}",lang:"js",code:`import { useState } from 'react';

export default function Scoreboard() {
  const [player, setPlayer] = useState({
    firstName: 'Ranjani',
    lastName: 'Shettar',
    score: 10,
  });

  function handlePlusClick() {
    player.score++;
  }

  function handleFirstNameChange(e) {
    setPlayer({
      ...player,
      firstName: e.target.value,
    });
  }

  function handleLastNameChange(e) {
    setPlayer({
      lastName: e.target.value
    });
  }

  return (
    <>
      <label>
        Score: <b>{player.score}</b>
        {' '}
        <button onClick={handlePlusClick}>
          +1
        </button>
      </label>
      <label>
        First name:
        <input
          value={player.firstName}
          onChange={handleFirstNameChange}
        />
      </label>
      <label>
        Last name:
        <input
          value={player.lastName}
          onChange={handleLastNameChange}
        />
      </label>
    </>
  );
}`},{file:"styles.css",lang:"css",code:`label { display: block; margin-bottom: 10px; }
input { margin-left: 5px; margin-bottom: 5px; }`}],answer:"<p>Here is a version with both bugs fixed:</p><p>The problem with <code>handlePlusClick</code> was that it mutated the <code>player</code> object. As a result, React did not know that there's a reason to re-render, and did not update the score on the screen. This is why, when you edited the first name, the state got updated, triggering a re-render which _also_ updated the score on the screen.</p><p>The problem with <code>handleLastNameChange</code> was that it did not copy the existing <code>...player</code> fields into the new object. This is why the score got lost after you edited the last name.</p>",answerFiles:[{file:"App.js",lang:"js",code:`import { useState } from 'react';

export default function Scoreboard() {
  const [player, setPlayer] = useState({
    firstName: 'Ranjani',
    lastName: 'Shettar',
    score: 10,
  });

  function handlePlusClick() {
    setPlayer({
      ...player,
      score: player.score + 1,
    });
  }

  function handleFirstNameChange(e) {
    setPlayer({
      ...player,
      firstName: e.target.value,
    });
  }

  function handleLastNameChange(e) {
    setPlayer({
      ...player,
      lastName: e.target.value
    });
  }

  return (
    <>
      <label>
        Score: <b>{player.score}</b>
        {' '}
        <button onClick={handlePlusClick}>
          +1
        </button>
      </label>
      <label>
        First name:
        <input
          value={player.firstName}
          onChange={handleFirstNameChange}
        />
      </label>
      <label>
        Last name:
        <input
          value={player.lastName}
          onChange={handleLastNameChange}
        />
      </label>
    </>
  );
}`},{file:"styles.css",lang:"css",code:`label { display: block; }
input { margin-left: 5px; margin-bottom: 5px; }`}]},{n:2,title:"Find and fix the mutation",prompt:`<p>There is a draggable box on a static background. You can change the box's color using the select input.</p><p>But there is a bug. If you move the box first, and then change its color, the background (which isn't supposed to move!) will "jump" to the box position. But this should not happen: the <code>Background</code>'s <code>position</code> prop is set to <code>initialPosition</code>, which is <code>{ x: 0, y: 0 }</code>. Why is the background moving after the color change?</p><p>Find the bug and fix it.</p>`,hint:"<p>If something unexpected changes, there is a mutation. Find the mutation in <code>App.js</code> and fix it.</p>",files:[{file:"{expectedErrors: {'react-compiler': [17]}} src/App.js",lang:"js",code:`import { useState } from 'react';
import Background from './Background.js';
import Box from './Box.js';

const initialPosition = {
  x: 0,
  y: 0
};

export default function Canvas() {
  const [shape, setShape] = useState({
    color: 'orange',
    position: initialPosition
  });

  function handleMove(dx, dy) {
    shape.position.x += dx;
    shape.position.y += dy;
  }

  function handleColorChange(e) {
    setShape({
      ...shape,
      color: e.target.value
    });
  }

  return (
    <>
      <select
        value={shape.color}
        onChange={handleColorChange}
      >
        <option value="orange">orange</option>
        <option value="lightpink">lightpink</option>
        <option value="aliceblue">aliceblue</option>
      </select>
      <Background
        position={initialPosition}
      />
      <Box
        color={shape.color}
        position={shape.position}
        onMove={handleMove}
      >
        Drag me!
      </Box>
    </>
  );
}`},{file:"src/Box.js",lang:"js",code:`import { useState } from 'react';

export default function Box({
  children,
  color,
  position,
  onMove
}) {
  const [
    lastCoordinates,
    setLastCoordinates
  ] = useState(null);

  function handlePointerDown(e) {
    e.target.setPointerCapture(e.pointerId);
    setLastCoordinates({
      x: e.clientX,
      y: e.clientY,
    });
  }

  function handlePointerMove(e) {
    if (lastCoordinates) {
      setLastCoordinates({
        x: e.clientX,
        y: e.clientY,
      });
      const dx = e.clientX - lastCoordinates.x;
      const dy = e.clientY - lastCoordinates.y;
      onMove(dx, dy);
    }
  }

  function handlePointerUp(e) {
    setLastCoordinates(null);
  }

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      style={{
        width: 100,
        height: 100,
        cursor: 'grab',
        backgroundColor: color,
        position: 'absolute',
        border: '1px solid black',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        transform: \`translate(
          \${position.x}px,
          \${position.y}px
        )\`,
      }}
    >{children}</div>
  );
}`},{file:"src/Background.js",lang:"js",code:`export default function Background({
  position
}) {
  return (
    <div style={{
      position: 'absolute',
      transform: \`translate(
        \${position.x}px,
        \${position.y}px
      )\`,
      width: 250,
      height: 250,
      backgroundColor: 'rgba(200, 200, 0, 0.2)',
    }} />
  );
};`},{file:"styles.css",lang:"css",code:`body { height: 280px; }
select { margin-bottom: 10px; }`}],answer:"<p>The problem was in the mutation inside <code>handleMove</code>. It mutated <code>shape.position</code>, but that's the same object that <code>initialPosition</code> points at. This is why both the shape and the background move. (It's a mutation, so the change doesn't reflect on the screen until an unrelated update--the color change--triggers a re-render.)</p><p>The fix is to remove the mutation from <code>handleMove</code>, and use the spread syntax to copy the shape. Note that <code>+=</code> is a mutation, so you need to rewrite it to use a regular <code>+</code> operation.</p>",answerFiles:[{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import Background from './Background.js';
import Box from './Box.js';

const initialPosition = {
  x: 0,
  y: 0
};

export default function Canvas() {
  const [shape, setShape] = useState({
    color: 'orange',
    position: initialPosition
  });

  function handleMove(dx, dy) {
    setShape({
      ...shape,
      position: {
        x: shape.position.x + dx,
        y: shape.position.y + dy,
      }
    });
  }

  function handleColorChange(e) {
    setShape({
      ...shape,
      color: e.target.value
    });
  }

  return (
    <>
      <select
        value={shape.color}
        onChange={handleColorChange}
      >
        <option value="orange">orange</option>
        <option value="lightpink">lightpink</option>
        <option value="aliceblue">aliceblue</option>
      </select>
      <Background
        position={initialPosition}
      />
      <Box
        color={shape.color}
        position={shape.position}
        onMove={handleMove}
      >
        Drag me!
      </Box>
    </>
  );
}`},{file:"src/Box.js",lang:"js",code:`import { useState } from 'react';

export default function Box({
  children,
  color,
  position,
  onMove
}) {
  const [
    lastCoordinates,
    setLastCoordinates
  ] = useState(null);

  function handlePointerDown(e) {
    e.target.setPointerCapture(e.pointerId);
    setLastCoordinates({
      x: e.clientX,
      y: e.clientY,
    });
  }

  function handlePointerMove(e) {
    if (lastCoordinates) {
      setLastCoordinates({
        x: e.clientX,
        y: e.clientY,
      });
      const dx = e.clientX - lastCoordinates.x;
      const dy = e.clientY - lastCoordinates.y;
      onMove(dx, dy);
    }
  }

  function handlePointerUp(e) {
    setLastCoordinates(null);
  }

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      style={{
        width: 100,
        height: 100,
        cursor: 'grab',
        backgroundColor: color,
        position: 'absolute',
        border: '1px solid black',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        transform: \`translate(
          \${position.x}px,
          \${position.y}px
        )\`,
      }}
    >{children}</div>
  );
}`},{file:"src/Background.js",lang:"js",code:`export default function Background({
  position
}) {
  return (
    <div style={{
      position: 'absolute',
      transform: \`translate(
        \${position.x}px,
        \${position.y}px
      )\`,
      width: 250,
      height: 250,
      backgroundColor: 'rgba(200, 200, 0, 0.2)',
    }} />
  );
};`},{file:"styles.css",lang:"css",code:`body { height: 280px; }
select { margin-bottom: 10px; }`}]},{n:3,title:"Update an object with Immer",prompt:"<p>This is the same buggy example as in the previous challenge. This time, fix the mutation by using Immer. For your convenience, <code>useImmer</code> is already imported, so you need to change the <code>shape</code> state variable to use it.</p>",hint:"",files:[{file:"{expectedErrors: {'react-compiler': [18]}} src/App.js",lang:"js",code:`import { useState } from 'react';
import { useImmer } from 'use-immer';
import Background from './Background.js';
import Box from './Box.js';

const initialPosition = {
  x: 0,
  y: 0
};

export default function Canvas() {
  const [shape, setShape] = useState({
    color: 'orange',
    position: initialPosition
  });

  function handleMove(dx, dy) {
    shape.position.x += dx;
    shape.position.y += dy;
  }

  function handleColorChange(e) {
    setShape({
      ...shape,
      color: e.target.value
    });
  }

  return (
    <>
      <select
        value={shape.color}
        onChange={handleColorChange}
      >
        <option value="orange">orange</option>
        <option value="lightpink">lightpink</option>
        <option value="aliceblue">aliceblue</option>
      </select>
      <Background
        position={initialPosition}
      />
      <Box
        color={shape.color}
        position={shape.position}
        onMove={handleMove}
      >
        Drag me!
      </Box>
    </>
  );
}`},{file:"src/Box.js",lang:"js",code:`import { useState } from 'react';

export default function Box({
  children,
  color,
  position,
  onMove
}) {
  const [
    lastCoordinates,
    setLastCoordinates
  ] = useState(null);

  function handlePointerDown(e) {
    e.target.setPointerCapture(e.pointerId);
    setLastCoordinates({
      x: e.clientX,
      y: e.clientY,
    });
  }

  function handlePointerMove(e) {
    if (lastCoordinates) {
      setLastCoordinates({
        x: e.clientX,
        y: e.clientY,
      });
      const dx = e.clientX - lastCoordinates.x;
      const dy = e.clientY - lastCoordinates.y;
      onMove(dx, dy);
    }
  }

  function handlePointerUp(e) {
    setLastCoordinates(null);
  }

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      style={{
        width: 100,
        height: 100,
        cursor: 'grab',
        backgroundColor: color,
        position: 'absolute',
        border: '1px solid black',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        transform: \`translate(
          \${position.x}px,
          \${position.y}px
        )\`,
      }}
    >{children}</div>
  );
}`},{file:"src/Background.js",lang:"js",code:`export default function Background({
  position
}) {
  return (
    <div style={{
      position: 'absolute',
      transform: \`translate(
        \${position.x}px,
        \${position.y}px
      )\`,
      width: 250,
      height: 250,
      backgroundColor: 'rgba(200, 200, 0, 0.2)',
    }} />
  );
};`},{file:"styles.css",lang:"css",code:`body { height: 280px; }
select { margin-bottom: 10px; }`},{file:"package.json",lang:"json",code:`{
  "dependencies": {
    "immer": "1.7.3",
    "react": "latest",
    "react-dom": "latest",
    "react-scripts": "latest",
    "use-immer": "0.5.1"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test --env=jsdom",
    "eject": "react-scripts eject"
  }
}`}],answer:"<p>This is the solution rewritten with Immer. Notice how the event handlers are written in a mutating fashion, but the bug does not occur. This is because under the hood, Immer never mutates the existing objects.</p>",answerFiles:[{file:"src/App.js",lang:"js",code:`import { useImmer } from 'use-immer';
import Background from './Background.js';
import Box from './Box.js';

const initialPosition = {
  x: 0,
  y: 0
};

export default function Canvas() {
  const [shape, updateShape] = useImmer({
    color: 'orange',
    position: initialPosition
  });

  function handleMove(dx, dy) {
    updateShape(draft => {
      draft.position.x += dx;
      draft.position.y += dy;
    });
  }

  function handleColorChange(e) {
    updateShape(draft => {
      draft.color = e.target.value;
    });
  }

  return (
    <>
      <select
        value={shape.color}
        onChange={handleColorChange}
      >
        <option value="orange">orange</option>
        <option value="lightpink">lightpink</option>
        <option value="aliceblue">aliceblue</option>
      </select>
      <Background
        position={initialPosition}
      />
      <Box
        color={shape.color}
        position={shape.position}
        onMove={handleMove}
      >
        Drag me!
      </Box>
    </>
  );
}`},{file:"src/Box.js",lang:"js",code:`import { useState } from 'react';

export default function Box({
  children,
  color,
  position,
  onMove
}) {
  const [
    lastCoordinates,
    setLastCoordinates
  ] = useState(null);

  function handlePointerDown(e) {
    e.target.setPointerCapture(e.pointerId);
    setLastCoordinates({
      x: e.clientX,
      y: e.clientY,
    });
  }

  function handlePointerMove(e) {
    if (lastCoordinates) {
      setLastCoordinates({
        x: e.clientX,
        y: e.clientY,
      });
      const dx = e.clientX - lastCoordinates.x;
      const dy = e.clientY - lastCoordinates.y;
      onMove(dx, dy);
    }
  }

  function handlePointerUp(e) {
    setLastCoordinates(null);
  }

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      style={{
        width: 100,
        height: 100,
        cursor: 'grab',
        backgroundColor: color,
        position: 'absolute',
        border: '1px solid black',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        transform: \`translate(
          \${position.x}px,
          \${position.y}px
        )\`,
      }}
    >{children}</div>
  );
}`},{file:"src/Background.js",lang:"js",code:`export default function Background({
  position
}) {
  return (
    <div style={{
      position: 'absolute',
      transform: \`translate(
        \${position.x}px,
        \${position.y}px
      )\`,
      width: 250,
      height: 250,
      backgroundColor: 'rgba(200, 200, 0, 0.2)',
    }} />
  );
};`},{file:"styles.css",lang:"css",code:`body { height: 280px; }
select { margin-bottom: 10px; }`},{file:"package.json",lang:"json",code:`{
  "dependencies": {
    "immer": "1.7.3",
    "react": "latest",
    "react-dom": "latest",
    "react-scripts": "latest",
    "use-immer": "0.5.1"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test --env=jsdom",
    "eject": "react-scripts eject"
  }
}`}]}]},"updating-arrays-in-state":{title:"Updating Arrays in State",chapter:"Adding Interactivity",part:"LEARN REACT",url:"https://react.dev/learn/updating-arrays-in-state",challenges:[{n:1,title:"Update an item in the shopping cart",prompt:'<p>Fill in the <code>handleIncreaseClick</code> logic so that pressing "+" increases the corresponding number:</p>',hint:"",files:[{file:"App.js",lang:"js",code:`import { useState } from 'react';

const initialProducts = [{
  id: 0,
  name: 'Baklava',
  count: 1,
}, {
  id: 1,
  name: 'Cheese',
  count: 5,
}, {
  id: 2,
  name: 'Spaghetti',
  count: 2,
}];

export default function ShoppingCart() {
  const [
    products,
    setProducts
  ] = useState(initialProducts)

  function handleIncreaseClick(productId) {

  }

  return (
    <ul>
      {products.map(product => (
        <li key={product.id}>
          {product.name}
          {' '}
          (<b>{product.count}</b>)
          <button onClick={() => {
            handleIncreaseClick(product.id);
          }}>
            +
          </button>
        </li>
      ))}
    </ul>
  );
}`},{file:"styles.css",lang:"css",code:"button { margin: 5px; }"}],answer:"<p>You can use the <code>map</code> function to create a new array, and then use the <code>...</code> object spread syntax to create a copy of the changed object for the new array:</p>",answerFiles:[{file:"App.js",lang:"js",code:`import { useState } from 'react';

const initialProducts = [{
  id: 0,
  name: 'Baklava',
  count: 1,
}, {
  id: 1,
  name: 'Cheese',
  count: 5,
}, {
  id: 2,
  name: 'Spaghetti',
  count: 2,
}];

export default function ShoppingCart() {
  const [
    products,
    setProducts
  ] = useState(initialProducts)

  function handleIncreaseClick(productId) {
    setProducts(products.map(product => {
      if (product.id === productId) {
        return {
          ...product,
          count: product.count + 1
        };
      } else {
        return product;
      }
    }))
  }

  return (
    <ul>
      {products.map(product => (
        <li key={product.id}>
          {product.name}
          {' '}
          (<b>{product.count}</b>)
          <button onClick={() => {
            handleIncreaseClick(product.id);
          }}>
            +
          </button>
        </li>
      ))}
    </ul>
  );
}`},{file:"styles.css",lang:"css",code:"button { margin: 5px; }"}]},{n:2,title:"Remove an item from the shopping cart",prompt:`<p>This shopping cart has a working "+" button, but the "–" button doesn't do anything. You need to add an event handler to it so that pressing it decreases the <code>count</code> of the corresponding product. If you press "–" when the count is 1, the product should automatically get removed from the cart. Make sure it never shows 0.</p>`,hint:"",files:[{file:"App.js",lang:"js",code:`import { useState } from 'react';

const initialProducts = [{
  id: 0,
  name: 'Baklava',
  count: 1,
}, {
  id: 1,
  name: 'Cheese',
  count: 5,
}, {
  id: 2,
  name: 'Spaghetti',
  count: 2,
}];

export default function ShoppingCart() {
  const [
    products,
    setProducts
  ] = useState(initialProducts)

  function handleIncreaseClick(productId) {
    setProducts(products.map(product => {
      if (product.id === productId) {
        return {
          ...product,
          count: product.count + 1
        };
      } else {
        return product;
      }
    }))
  }

  return (
    <ul>
      {products.map(product => (
        <li key={product.id}>
          {product.name}
          {' '}
          (<b>{product.count}</b>)
          <button onClick={() => {
            handleIncreaseClick(product.id);
          }}>
            +
          </button>
          <button>
            –
          </button>
        </li>
      ))}
    </ul>
  );
}`},{file:"styles.css",lang:"css",code:"button { margin: 5px; }"}],answer:"<p>You can first use <code>map</code> to produce a new array, and then <code>filter</code> to remove products with a <code>count</code> set to <code>0</code>:</p>",answerFiles:[{file:"App.js",lang:"js",code:`import { useState } from 'react';

const initialProducts = [{
  id: 0,
  name: 'Baklava',
  count: 1,
}, {
  id: 1,
  name: 'Cheese',
  count: 5,
}, {
  id: 2,
  name: 'Spaghetti',
  count: 2,
}];

export default function ShoppingCart() {
  const [
    products,
    setProducts
  ] = useState(initialProducts)

  function handleIncreaseClick(productId) {
    setProducts(products.map(product => {
      if (product.id === productId) {
        return {
          ...product,
          count: product.count + 1
        };
      } else {
        return product;
      }
    }))
  }

  function handleDecreaseClick(productId) {
    let nextProducts = products.map(product => {
      if (product.id === productId) {
        return {
          ...product,
          count: product.count - 1
        };
      } else {
        return product;
      }
    });
    nextProducts = nextProducts.filter(p =>
      p.count > 0
    );
    setProducts(nextProducts)
  }

  return (
    <ul>
      {products.map(product => (
        <li key={product.id}>
          {product.name}
          {' '}
          (<b>{product.count}</b>)
          <button onClick={() => {
            handleIncreaseClick(product.id);
          }}>
            +
          </button>
          <button onClick={() => {
            handleDecreaseClick(product.id);
          }}>
            –
          </button>
        </li>
      ))}
    </ul>
  );
}`},{file:"styles.css",lang:"css",code:"button { margin: 5px; }"}]},{n:3,title:"Fix the mutations using non-mutative methods",prompt:"<p>In this example, all of the event handlers in <code>App.js</code> use mutation. As a result, editing and deleting todos doesn't work. Rewrite <code>handleAddTodo</code>, <code>handleChangeTodo</code>, and <code>handleDeleteTodo</code> to use the non-mutative methods:</p>",hint:"",files:[{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import AddTodo from './AddTodo.js';
import TaskList from './TaskList.js';

let nextId = 3;
const initialTodos = [
  { id: 0, title: 'Buy milk', done: true },
  { id: 1, title: 'Eat tacos', done: false },
  { id: 2, title: 'Brew tea', done: false },
];

export default function TaskApp() {
  const [todos, setTodos] = useState(
    initialTodos
  );

  function handleAddTodo(title) {
    todos.push({
      id: nextId++,
      title: title,
      done: false
    });
  }

  function handleChangeTodo(nextTodo) {
    const todo = todos.find(t =>
      t.id === nextTodo.id
    );
    todo.title = nextTodo.title;
    todo.done = nextTodo.done;
  }

  function handleDeleteTodo(todoId) {
    const index = todos.findIndex(t =>
      t.id === todoId
    );
    todos.splice(index, 1);
  }

  return (
    <>
      <AddTodo
        onAddTodo={handleAddTodo}
      />
      <TaskList
        todos={todos}
        onChangeTodo={handleChangeTodo}
        onDeleteTodo={handleDeleteTodo}
      />
    </>
  );
}`},{file:"src/AddTodo.js",lang:"js",code:`import { useState } from 'react';

export default function AddTodo({ onAddTodo }) {
  const [title, setTitle] = useState('');
  return (
    <>
      <input
        placeholder="Add todo"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button onClick={() => {
        setTitle('');
        onAddTodo(title);
      }}>Add</button>
    </>
  )
}`},{file:"src/TaskList.js",lang:"js",code:`import { useState } from 'react';

export default function TaskList({
  todos,
  onChangeTodo,
  onDeleteTodo
}) {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          <Task
            todo={todo}
            onChange={onChangeTodo}
            onDelete={onDeleteTodo}
          />
        </li>
      ))}
    </ul>
  );
}

function Task({ todo, onChange, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  let todoContent;
  if (isEditing) {
    todoContent = (
      <>
        <input
          value={todo.title}
          onChange={e => {
            onChange({
              ...todo,
              title: e.target.value
            });
          }} />
        <button onClick={() => setIsEditing(false)}>
          Save
        </button>
      </>
    );
  } else {
    todoContent = (
      <>
        {todo.title}
        <button onClick={() => setIsEditing(true)}>
          Edit
        </button>
      </>
    );
  }
  return (
    <label>
      <input
        type="checkbox"
        checked={todo.done}
        onChange={e => {
          onChange({
            ...todo,
            done: e.target.checked
          });
        }}
      />
      {todoContent}
      <button onClick={() => onDelete(todo.id)}>
        Delete
      </button>
    </label>
  );
}`},{file:"styles.css",lang:"css",code:`button { margin: 5px; }
li { list-style-type: none; }
ul, li { margin: 0; padding: 0; }`}],answer:"<p>In <code>handleAddTodo</code>, you can use the array spread syntax. In <code>handleChangeTodo</code>, you can create a new array with <code>map</code>. In <code>handleDeleteTodo</code>, you can create a new array with <code>filter</code>. Now the list works correctly:</p>",answerFiles:[{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import AddTodo from './AddTodo.js';
import TaskList from './TaskList.js';

let nextId = 3;
const initialTodos = [
  { id: 0, title: 'Buy milk', done: true },
  { id: 1, title: 'Eat tacos', done: false },
  { id: 2, title: 'Brew tea', done: false },
];

export default function TaskApp() {
  const [todos, setTodos] = useState(
    initialTodos
  );

  function handleAddTodo(title) {
    setTodos([
      ...todos,
      {
        id: nextId++,
        title: title,
        done: false
      }
    ]);
  }

  function handleChangeTodo(nextTodo) {
    setTodos(todos.map(t => {
      if (t.id === nextTodo.id) {
        return nextTodo;
      } else {
        return t;
      }
    }));
  }

  function handleDeleteTodo(todoId) {
    setTodos(
      todos.filter(t => t.id !== todoId)
    );
  }

  return (
    <>
      <AddTodo
        onAddTodo={handleAddTodo}
      />
      <TaskList
        todos={todos}
        onChangeTodo={handleChangeTodo}
        onDeleteTodo={handleDeleteTodo}
      />
    </>
  );
}`},{file:"src/AddTodo.js",lang:"js",code:`import { useState } from 'react';

export default function AddTodo({ onAddTodo }) {
  const [title, setTitle] = useState('');
  return (
    <>
      <input
        placeholder="Add todo"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button onClick={() => {
        setTitle('');
        onAddTodo(title);
      }}>Add</button>
    </>
  )
}`},{file:"src/TaskList.js",lang:"js",code:`import { useState } from 'react';

export default function TaskList({
  todos,
  onChangeTodo,
  onDeleteTodo
}) {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          <Task
            todo={todo}
            onChange={onChangeTodo}
            onDelete={onDeleteTodo}
          />
        </li>
      ))}
    </ul>
  );
}

function Task({ todo, onChange, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  let todoContent;
  if (isEditing) {
    todoContent = (
      <>
        <input
          value={todo.title}
          onChange={e => {
            onChange({
              ...todo,
              title: e.target.value
            });
          }} />
        <button onClick={() => setIsEditing(false)}>
          Save
        </button>
      </>
    );
  } else {
    todoContent = (
      <>
        {todo.title}
        <button onClick={() => setIsEditing(true)}>
          Edit
        </button>
      </>
    );
  }
  return (
    <label>
      <input
        type="checkbox"
        checked={todo.done}
        onChange={e => {
          onChange({
            ...todo,
            done: e.target.checked
          });
        }}
      />
      {todoContent}
      <button onClick={() => onDelete(todo.id)}>
        Delete
      </button>
    </label>
  );
}`},{file:"styles.css",lang:"css",code:`button { margin: 5px; }
li { list-style-type: none; }
ul, li { margin: 0; padding: 0; }`}]},{n:4,title:"Fix the mutations using Immer",prompt:"<p>This is the same example as in the previous challenge. This time, fix the mutations by using Immer. For your convenience, <code>useImmer</code> is already imported, so you need to change the <code>todos</code> state variable to use it.</p>",hint:"",files:[{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import { useImmer } from 'use-immer';
import AddTodo from './AddTodo.js';
import TaskList from './TaskList.js';

let nextId = 3;
const initialTodos = [
  { id: 0, title: 'Buy milk', done: true },
  { id: 1, title: 'Eat tacos', done: false },
  { id: 2, title: 'Brew tea', done: false },
];

export default function TaskApp() {
  const [todos, setTodos] = useState(
    initialTodos
  );

  function handleAddTodo(title) {
    todos.push({
      id: nextId++,
      title: title,
      done: false
    });
  }

  function handleChangeTodo(nextTodo) {
    const todo = todos.find(t =>
      t.id === nextTodo.id
    );
    todo.title = nextTodo.title;
    todo.done = nextTodo.done;
  }

  function handleDeleteTodo(todoId) {
    const index = todos.findIndex(t =>
      t.id === todoId
    );
    todos.splice(index, 1);
  }

  return (
    <>
      <AddTodo
        onAddTodo={handleAddTodo}
      />
      <TaskList
        todos={todos}
        onChangeTodo={handleChangeTodo}
        onDeleteTodo={handleDeleteTodo}
      />
    </>
  );
}`},{file:"src/AddTodo.js",lang:"js",code:`import { useState } from 'react';

export default function AddTodo({ onAddTodo }) {
  const [title, setTitle] = useState('');
  return (
    <>
      <input
        placeholder="Add todo"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button onClick={() => {
        setTitle('');
        onAddTodo(title);
      }}>Add</button>
    </>
  )
}`},{file:"src/TaskList.js",lang:"js",code:`import { useState } from 'react';

export default function TaskList({
  todos,
  onChangeTodo,
  onDeleteTodo
}) {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          <Task
            todo={todo}
            onChange={onChangeTodo}
            onDelete={onDeleteTodo}
          />
        </li>
      ))}
    </ul>
  );
}

function Task({ todo, onChange, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  let todoContent;
  if (isEditing) {
    todoContent = (
      <>
        <input
          value={todo.title}
          onChange={e => {
            onChange({
              ...todo,
              title: e.target.value
            });
          }} />
        <button onClick={() => setIsEditing(false)}>
          Save
        </button>
      </>
    );
  } else {
    todoContent = (
      <>
        {todo.title}
        <button onClick={() => setIsEditing(true)}>
          Edit
        </button>
      </>
    );
  }
  return (
    <label>
      <input
        type="checkbox"
        checked={todo.done}
        onChange={e => {
          onChange({
            ...todo,
            done: e.target.checked
          });
        }}
      />
      {todoContent}
      <button onClick={() => onDelete(todo.id)}>
        Delete
      </button>
    </label>
  );
}`},{file:"styles.css",lang:"css",code:`button { margin: 5px; }
li { list-style-type: none; }
ul, li { margin: 0; padding: 0; }`},{file:"package.json",lang:"json",code:`{
  "dependencies": {
    "immer": "1.7.3",
    "react": "latest",
    "react-dom": "latest",
    "react-scripts": "latest",
    "use-immer": "0.5.1"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test --env=jsdom",
    "eject": "react-scripts eject"
  }
}`}],answer:"<p>With Immer, you can write code in the mutative fashion, as long as you're only mutating parts of the <code>draft</code> that Immer gives you. Here, all mutations are performed on the <code>draft</code> so the code works:</p><p>You can also mix and match the mutative and non-mutative approaches with Immer.</p><p>For example, in this version <code>handleAddTodo</code> is implemented by mutating the Immer <code>draft</code>, while <code>handleChangeTodo</code> and <code>handleDeleteTodo</code> use the non-mutative <code>map</code> and <code>filter</code> methods:</p><p>With Immer, you can pick the style that feels the most natural for each separate case.</p>",answerFiles:[{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import { useImmer } from 'use-immer';
import AddTodo from './AddTodo.js';
import TaskList from './TaskList.js';

let nextId = 3;
const initialTodos = [
  { id: 0, title: 'Buy milk', done: true },
  { id: 1, title: 'Eat tacos', done: false },
  { id: 2, title: 'Brew tea', done: false },
];

export default function TaskApp() {
  const [todos, updateTodos] = useImmer(
    initialTodos
  );

  function handleAddTodo(title) {
    updateTodos(draft => {
      draft.push({
        id: nextId++,
        title: title,
        done: false
      });
    });
  }

  function handleChangeTodo(nextTodo) {
    updateTodos(draft => {
      const todo = draft.find(t =>
        t.id === nextTodo.id
      );
      todo.title = nextTodo.title;
      todo.done = nextTodo.done;
    });
  }

  function handleDeleteTodo(todoId) {
    updateTodos(draft => {
      const index = draft.findIndex(t =>
        t.id === todoId
      );
      draft.splice(index, 1);
    });
  }

  return (
    <>
      <AddTodo
        onAddTodo={handleAddTodo}
      />
      <TaskList
        todos={todos}
        onChangeTodo={handleChangeTodo}
        onDeleteTodo={handleDeleteTodo}
      />
    </>
  );
}`},{file:"src/AddTodo.js",lang:"js",code:`import { useState } from 'react';

export default function AddTodo({ onAddTodo }) {
  const [title, setTitle] = useState('');
  return (
    <>
      <input
        placeholder="Add todo"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button onClick={() => {
        setTitle('');
        onAddTodo(title);
      }}>Add</button>
    </>
  )
}`},{file:"src/TaskList.js",lang:"js",code:`import { useState } from 'react';

export default function TaskList({
  todos,
  onChangeTodo,
  onDeleteTodo
}) {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          <Task
            todo={todo}
            onChange={onChangeTodo}
            onDelete={onDeleteTodo}
          />
        </li>
      ))}
    </ul>
  );
}

function Task({ todo, onChange, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  let todoContent;
  if (isEditing) {
    todoContent = (
      <>
        <input
          value={todo.title}
          onChange={e => {
            onChange({
              ...todo,
              title: e.target.value
            });
          }} />
        <button onClick={() => setIsEditing(false)}>
          Save
        </button>
      </>
    );
  } else {
    todoContent = (
      <>
        {todo.title}
        <button onClick={() => setIsEditing(true)}>
          Edit
        </button>
      </>
    );
  }
  return (
    <label>
      <input
        type="checkbox"
        checked={todo.done}
        onChange={e => {
          onChange({
            ...todo,
            done: e.target.checked
          });
        }}
      />
      {todoContent}
      <button onClick={() => onDelete(todo.id)}>
        Delete
      </button>
    </label>
  );
}`},{file:"styles.css",lang:"css",code:`button { margin: 5px; }
li { list-style-type: none; }
ul, li { margin: 0; padding: 0; }`},{file:"package.json",lang:"json",code:`{
  "dependencies": {
    "immer": "1.7.3",
    "react": "latest",
    "react-dom": "latest",
    "react-scripts": "latest",
    "use-immer": "0.5.1"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test --env=jsdom",
    "eject": "react-scripts eject"
  }
}`},{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import { useImmer } from 'use-immer';
import AddTodo from './AddTodo.js';
import TaskList from './TaskList.js';

let nextId = 3;
const initialTodos = [
  { id: 0, title: 'Buy milk', done: true },
  { id: 1, title: 'Eat tacos', done: false },
  { id: 2, title: 'Brew tea', done: false },
];

export default function TaskApp() {
  const [todos, updateTodos] = useImmer(
    initialTodos
  );

  function handleAddTodo(title) {
    updateTodos(draft => {
      draft.push({
        id: nextId++,
        title: title,
        done: false
      });
    });
  }

  function handleChangeTodo(nextTodo) {
    updateTodos(todos.map(todo => {
      if (todo.id === nextTodo.id) {
        return nextTodo;
      } else {
        return todo;
      }
    }));
  }

  function handleDeleteTodo(todoId) {
    updateTodos(
      todos.filter(t => t.id !== todoId)
    );
  }

  return (
    <>
      <AddTodo
        onAddTodo={handleAddTodo}
      />
      <TaskList
        todos={todos}
        onChangeTodo={handleChangeTodo}
        onDeleteTodo={handleDeleteTodo}
      />
    </>
  );
}`},{file:"src/AddTodo.js",lang:"js",code:`import { useState } from 'react';

export default function AddTodo({ onAddTodo }) {
  const [title, setTitle] = useState('');
  return (
    <>
      <input
        placeholder="Add todo"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button onClick={() => {
        setTitle('');
        onAddTodo(title);
      }}>Add</button>
    </>
  )
}`},{file:"src/TaskList.js",lang:"js",code:`import { useState } from 'react';

export default function TaskList({
  todos,
  onChangeTodo,
  onDeleteTodo
}) {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          <Task
            todo={todo}
            onChange={onChangeTodo}
            onDelete={onDeleteTodo}
          />
        </li>
      ))}
    </ul>
  );
}

function Task({ todo, onChange, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  let todoContent;
  if (isEditing) {
    todoContent = (
      <>
        <input
          value={todo.title}
          onChange={e => {
            onChange({
              ...todo,
              title: e.target.value
            });
          }} />
        <button onClick={() => setIsEditing(false)}>
          Save
        </button>
      </>
    );
  } else {
    todoContent = (
      <>
        {todo.title}
        <button onClick={() => setIsEditing(true)}>
          Edit
        </button>
      </>
    );
  }
  return (
    <label>
      <input
        type="checkbox"
        checked={todo.done}
        onChange={e => {
          onChange({
            ...todo,
            done: e.target.checked
          });
        }}
      />
      {todoContent}
      <button onClick={() => onDelete(todo.id)}>
        Delete
      </button>
    </label>
  );
}`},{file:"styles.css",lang:"css",code:`button { margin: 5px; }
li { list-style-type: none; }
ul, li { margin: 0; padding: 0; }`},{file:"package.json",lang:"json",code:`{
  "dependencies": {
    "immer": "1.7.3",
    "react": "latest",
    "react-dom": "latest",
    "react-scripts": "latest",
    "use-immer": "0.5.1"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test --env=jsdom",
    "eject": "react-scripts eject"
  }
}`}]}]},"managing-state":{title:"Managing State",chapter:"Managing State",part:"LEARN REACT",url:"https://react.dev/learn/managing-state",challenges:[]},"reacting-to-input-with-state":{title:"Reacting to Input with State",chapter:"Managing State",part:"LEARN REACT",url:"https://react.dev/learn/reacting-to-input-with-state",challenges:[{n:1,title:"Add and remove a CSS class",prompt:"<p>Make it so that clicking on the picture <i>removes</i> the <code>background--active</code> CSS class from the outer <code>&lt;div&gt;</code>, but <i>adds</i> the <code>picture--active</code> class to the <code>&lt;img&gt;</code>. Clicking the background again should restore the original CSS classes.</p><p>Visually, you should expect that clicking on the picture removes the purple background and highlights the picture border. Clicking outside the picture highlights the background, but removes the picture border highlight.</p>",hint:"",files:[{file:"App.js",lang:"js",code:`export default function Picture() {
  return (
    <div className="background background--active">
      <img
        className="picture"
        alt="Rainbow houses in Kampung Pelangi, Indonesia"
        src="https://react.dev/images/docs/scientists/5qwVYb1.jpeg"
      />
    </div>
  );
}`},{file:"styles.css",lang:"css",code:`body { margin: 0; padding: 0; height: 250px; }

.background {
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #eee;
}

.background--active {
  background: #a6b5ff;
}

.picture {
  width: 200px;
  height: 200px;
  border-radius: 10px;
  border: 5px solid transparent;
}

.picture--active {
  border: 5px solid #a6b5ff;
}`}],answer:`<p>This component has two visual states: when the image is active, and when the image is inactive:</p><ul><li>When the image is active, the CSS classes are <code>background</code> and <code>picture picture--active</code>.</li><li>When the image is inactive, the CSS classes are <code>background background--active</code> and <code>picture</code>.</li></ul><p>A single boolean state variable is enough to remember whether the image is active. The original task was to remove or add CSS classes. However, in React you need to <i>describe</i> what you want to see rather than <i>manipulate</i> the UI elements. So you need to calculate both CSS classes based on the current state. You also need to <a href="/learn/responding-to-events#stopping-propagation" target="_blank" rel="noopener noreferrer">stop the propagation</a> so that clicking the image doesn't register as a click on the background.</p><p>Verify that this version works by clicking the image and then outside of it:</p><p>Alternatively, you could return two separate chunks of JSX:</p><p>Keep in mind that if two different JSX chunks describe the same tree, their nesting (first <code>&lt;div&gt;</code> → first <code>&lt;img&gt;</code>) has to line up. Otherwise, toggling <code>isActive</code> would recreate the whole tree below and <a href="/learn/preserving-and-resetting-state" target="_blank" rel="noopener noreferrer">reset its state.</a> This is why, if a similar JSX tree gets returned in both cases, it is better to write them as a single piece of JSX.</p>`,answerFiles:[{file:"App.js",lang:"js",code:`import { useState } from 'react';

export default function Picture() {
  const [isActive, setIsActive] = useState(false);

  let backgroundClassName = 'background';
  let pictureClassName = 'picture';
  if (isActive) {
    pictureClassName += ' picture--active';
  } else {
    backgroundClassName += ' background--active';
  }

  return (
    <div
      className={backgroundClassName}
      onClick={() => setIsActive(false)}
    >
      <img
        onClick={e => {
          e.stopPropagation();
          setIsActive(true);
        }}
        className={pictureClassName}
        alt="Rainbow houses in Kampung Pelangi, Indonesia"
        src="https://react.dev/images/docs/scientists/5qwVYb1.jpeg"
      />
    </div>
  );
}`},{file:"styles.css",lang:"css",code:`body { margin: 0; padding: 0; height: 250px; }

.background {
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #eee;
}

.background--active {
  background: #a6b5ff;
}

.picture {
  width: 200px;
  height: 200px;
  border-radius: 10px;
  border: 5px solid transparent;
}

.picture--active {
  border: 5px solid #a6b5ff;
}`},{file:"App.js",lang:"js",code:`import { useState } from 'react';

export default function Picture() {
  const [isActive, setIsActive] = useState(false);
  if (isActive) {
    return (
      <div
        className="background"
        onClick={() => setIsActive(false)}
      >
        <img
          className="picture picture--active"
          alt="Rainbow houses in Kampung Pelangi, Indonesia"
          src="https://react.dev/images/docs/scientists/5qwVYb1.jpeg"
          onClick={e => e.stopPropagation()}
        />
      </div>
    );
  }
  return (
    <div className="background background--active">
      <img
        className="picture"
        alt="Rainbow houses in Kampung Pelangi, Indonesia"
        src="https://react.dev/images/docs/scientists/5qwVYb1.jpeg"
        onClick={() => setIsActive(true)}
      />
    </div>
  );
}`},{file:"styles.css",lang:"css",code:`body { margin: 0; padding: 0; height: 250px; }

.background {
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #eee;
}

.background--active {
  background: #a6b5ff;
}

.picture {
  width: 200px;
  height: 200px;
  border-radius: 10px;
  border: 5px solid transparent;
}

.picture--active {
  border: 5px solid #a6b5ff;
}`}]},{n:2,title:"Profile editor",prompt:`<p>Here is a small form implemented with plain JavaScript and DOM. Play with it to understand its behavior:</p><p>This form switches between two modes: in the editing mode, you see the inputs, and in the viewing mode, you only see the result. The button label changes between "Edit" and "Save" depending on the mode you're in. When you change the inputs, the welcome message at the bottom updates in real time.</p><p>Your task is to reimplement it in React in the sandbox below. For your convenience, the markup was already converted to JSX, but you'll need to make it show and hide the inputs like the original does.</p><p>Make sure that it updates the text at the bottom, too!</p>`,hint:"",files:[{file:"src/index.js active",lang:"js",code:`function handleFormSubmit(e) {
  e.preventDefault();
  if (editButton.textContent === 'Edit Profile') {
    editButton.textContent = 'Save Profile';
    hide(firstNameText);
    hide(lastNameText);
    show(firstNameInput);
    show(lastNameInput);
  } else {
    editButton.textContent = 'Edit Profile';
    hide(firstNameInput);
    hide(lastNameInput);
    show(firstNameText);
    show(lastNameText);
  }
}

function handleFirstNameChange() {
  firstNameText.textContent = firstNameInput.value;
  helloText.textContent = (
    'Hello ' +
    firstNameInput.value + ' ' +
    lastNameInput.value + '!'
  );
}

function handleLastNameChange() {
  lastNameText.textContent = lastNameInput.value;
  helloText.textContent = (
    'Hello ' +
    firstNameInput.value + ' ' +
    lastNameInput.value + '!'
  );
}

function hide(el) {
  el.style.display = 'none';
}

function show(el) {
  el.style.display = '';
}

let form = document.getElementById('form');
let editButton = document.getElementById('editButton');
let firstNameInput = document.getElementById('firstNameInput');
let firstNameText = document.getElementById('firstNameText');
let lastNameInput = document.getElementById('lastNameInput');
let lastNameText = document.getElementById('lastNameText');
let helloText = document.getElementById('helloText');
form.onsubmit = handleFormSubmit;
firstNameInput.oninput = handleFirstNameChange;
lastNameInput.oninput = handleLastNameChange;`},{file:"sandbox.config.json hidden",lang:"js",code:`{
  "hardReloadOnChange": true
}`},{file:"public/index.html",lang:"js",code:`<form id="form">
  <label>
    First name:
    <b id="firstNameText">Jane</b>
    <input
      id="firstNameInput"
      value="Jane"
      style="display: none">
  </label>
  <label>
    Last name:
    <b id="lastNameText">Jacobs</b>
    <input
      id="lastNameInput"
      value="Jacobs"
      style="display: none">
  </label>
  <button type="submit" id="editButton">Edit Profile</button>
  <p><i id="helloText">Hello, Jane Jacobs!</i></p>
</form>

<style>
* { box-sizing: border-box; }
body { font-family: sans-serif; margin: 20px; padding: 0; }
label { display: block; margin-bottom: 20px; }
</style>`},{file:"App.js",lang:"js",code:`export default function EditProfile() {
  return (
    <form>
      <label>
        First name:{' '}
        <b>Jane</b>
        <input />
      </label>
      <label>
        Last name:{' '}
        <b>Jacobs</b>
        <input />
      </label>
      <button type="submit">
        Edit Profile
      </button>
      <p><i>Hello, Jane Jacobs!</i></p>
    </form>
  );
}`},{file:"styles.css",lang:"css",code:"label { display: block; margin-bottom: 20px; }"}],answer:`<p>You will need two state variables to hold the input values: <code>firstName</code> and <code>lastName</code>. You're also going to need an <code>isEditing</code> state variable that holds whether to display the inputs or not. You should _not_ need a <code>fullName</code> variable because the full name can always be calculated from the <code>firstName</code> and the <code>lastName</code>.</p><p>Finally, you should use <a href="/learn/conditional-rendering" target="_blank" rel="noopener noreferrer">conditional rendering</a> to show or hide the inputs depending on <code>isEditing</code>.</p><p>Compare this solution to the original imperative code. How are they different?</p>`,answerFiles:[{file:"App.js",lang:"js",code:`import { useState } from 'react';

export default function EditProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [firstName, setFirstName] = useState('Jane');
  const [lastName, setLastName] = useState('Jacobs');

  return (
    <form onSubmit={e => {
      e.preventDefault();
      setIsEditing(!isEditing);
    }}>
      <label>
        First name:{' '}
        {isEditing ? (
          <input
            value={firstName}
            onChange={e => {
              setFirstName(e.target.value)
            }}
          />
        ) : (
          <b>{firstName}</b>
        )}
      </label>
      <label>
        Last name:{' '}
        {isEditing ? (
          <input
            value={lastName}
            onChange={e => {
              setLastName(e.target.value)
            }}
          />
        ) : (
          <b>{lastName}</b>
        )}
      </label>
      <button type="submit">
        {isEditing ? 'Save' : 'Edit'} Profile
      </button>
      <p><i>Hello, {firstName} {lastName}!</i></p>
    </form>
  );
}`},{file:"styles.css",lang:"css",code:"label { display: block; margin-bottom: 20px; }"}]},{n:3,title:"Refactor the imperative solution without React",prompt:"<p>Here is the original sandbox from the previous challenge, written imperatively without React:</p><p>Imagine React didn't exist. Can you refactor this code in a way that makes the logic less fragile and more similar to the React version? What would it look like if the state was explicit, like in React?</p><p>If you're struggling to think where to start, the stub below already has most of the structure in place. If you start here, fill in the missing logic in the <code>updateDOM</code> function. (Refer to the original code where needed.)</p>",hint:"",files:[{file:"src/index.js active",lang:"js",code:`function handleFormSubmit(e) {
  e.preventDefault();
  if (editButton.textContent === 'Edit Profile') {
    editButton.textContent = 'Save Profile';
    hide(firstNameText);
    hide(lastNameText);
    show(firstNameInput);
    show(lastNameInput);
  } else {
    editButton.textContent = 'Edit Profile';
    hide(firstNameInput);
    hide(lastNameInput);
    show(firstNameText);
    show(lastNameText);
  }
}

function handleFirstNameChange() {
  firstNameText.textContent = firstNameInput.value;
  helloText.textContent = (
    'Hello ' +
    firstNameInput.value + ' ' +
    lastNameInput.value + '!'
  );
}

function handleLastNameChange() {
  lastNameText.textContent = lastNameInput.value;
  helloText.textContent = (
    'Hello ' +
    firstNameInput.value + ' ' +
    lastNameInput.value + '!'
  );
}

function hide(el) {
  el.style.display = 'none';
}

function show(el) {
  el.style.display = '';
}

let form = document.getElementById('form');
let editButton = document.getElementById('editButton');
let firstNameInput = document.getElementById('firstNameInput');
let firstNameText = document.getElementById('firstNameText');
let lastNameInput = document.getElementById('lastNameInput');
let lastNameText = document.getElementById('lastNameText');
let helloText = document.getElementById('helloText');
form.onsubmit = handleFormSubmit;
firstNameInput.oninput = handleFirstNameChange;
lastNameInput.oninput = handleLastNameChange;`},{file:"sandbox.config.json hidden",lang:"js",code:`{
  "hardReloadOnChange": true
}`},{file:"public/index.html",lang:"js",code:`<form id="form">
  <label>
    First name:
    <b id="firstNameText">Jane</b>
    <input
      id="firstNameInput"
      value="Jane"
      style="display: none">
  </label>
  <label>
    Last name:
    <b id="lastNameText">Jacobs</b>
    <input
      id="lastNameInput"
      value="Jacobs"
      style="display: none">
  </label>
  <button type="submit" id="editButton">Edit Profile</button>
  <p><i id="helloText">Hello, Jane Jacobs!</i></p>
</form>

<style>
* { box-sizing: border-box; }
body { font-family: sans-serif; margin: 20px; padding: 0; }
label { display: block; margin-bottom: 20px; }
</style>`},{file:"src/index.js active",lang:"js",code:`let firstName = 'Jane';
let lastName = 'Jacobs';
let isEditing = false;

function handleFormSubmit(e) {
  e.preventDefault();
  setIsEditing(!isEditing);
}

function handleFirstNameChange(e) {
  setFirstName(e.target.value);
}

function handleLastNameChange(e) {
  setLastName(e.target.value);
}

function setFirstName(value) {
  firstName = value;
  updateDOM();
}

function setLastName(value) {
  lastName = value;
  updateDOM();
}

function setIsEditing(value) {
  isEditing = value;
  updateDOM();
}

function updateDOM() {
  if (isEditing) {
    editButton.textContent = 'Save Profile';
    // TODO: show inputs, hide content
  } else {
    editButton.textContent = 'Edit Profile';
    // TODO: hide inputs, show content
  }
  // TODO: update text labels
}

function hide(el) {
  el.style.display = 'none';
}

function show(el) {
  el.style.display = '';
}

let form = document.getElementById('form');
let editButton = document.getElementById('editButton');
let firstNameInput = document.getElementById('firstNameInput');
let firstNameText = document.getElementById('firstNameText');
let lastNameInput = document.getElementById('lastNameInput');
let lastNameText = document.getElementById('lastNameText');
let helloText = document.getElementById('helloText');
form.onsubmit = handleFormSubmit;
firstNameInput.oninput = handleFirstNameChange;
lastNameInput.oninput = handleLastNameChange;`},{file:"sandbox.config.json hidden",lang:"js",code:`{
  "hardReloadOnChange": true
}`},{file:"public/index.html",lang:"js",code:`<form id="form">
  <label>
    First name:
    <b id="firstNameText">Jane</b>
    <input
      id="firstNameInput"
      value="Jane"
      style="display: none">
  </label>
  <label>
    Last name:
    <b id="lastNameText">Jacobs</b>
    <input
      id="lastNameInput"
      value="Jacobs"
      style="display: none">
  </label>
  <button type="submit" id="editButton">Edit Profile</button>
  <p><i id="helloText">Hello, Jane Jacobs!</i></p>
</form>

<style>
* { box-sizing: border-box; }
body { font-family: sans-serif; margin: 20px; padding: 0; }
label { display: block; margin-bottom: 20px; }
</style>`}],answer:"<p>The missing logic included toggling the display of inputs and content, and updating the labels:</p><p>The <code>updateDOM</code> function you wrote shows what React does under the hood when you set the state. (However, React also avoids touching the DOM for properties that have not changed since the last time they were set.)</p>",answerFiles:[{file:"src/index.js active",lang:"js",code:`let firstName = 'Jane';
let lastName = 'Jacobs';
let isEditing = false;

function handleFormSubmit(e) {
  e.preventDefault();
  setIsEditing(!isEditing);
}

function handleFirstNameChange(e) {
  setFirstName(e.target.value);
}

function handleLastNameChange(e) {
  setLastName(e.target.value);
}

function setFirstName(value) {
  firstName = value;
  updateDOM();
}

function setLastName(value) {
  lastName = value;
  updateDOM();
}

function setIsEditing(value) {
  isEditing = value;
  updateDOM();
}

function updateDOM() {
  if (isEditing) {
    editButton.textContent = 'Save Profile';
    hide(firstNameText);
    hide(lastNameText);
    show(firstNameInput);
    show(lastNameInput);
  } else {
    editButton.textContent = 'Edit Profile';
    hide(firstNameInput);
    hide(lastNameInput);
    show(firstNameText);
    show(lastNameText);
  }
  firstNameText.textContent = firstName;
  lastNameText.textContent = lastName;
  helloText.textContent = (
    'Hello ' +
    firstName + ' ' +
    lastName + '!'
  );
}

function hide(el) {
  el.style.display = 'none';
}

function show(el) {
  el.style.display = '';
}

let form = document.getElementById('form');
let editButton = document.getElementById('editButton');
let firstNameInput = document.getElementById('firstNameInput');
let firstNameText = document.getElementById('firstNameText');
let lastNameInput = document.getElementById('lastNameInput');
let lastNameText = document.getElementById('lastNameText');
let helloText = document.getElementById('helloText');
form.onsubmit = handleFormSubmit;
firstNameInput.oninput = handleFirstNameChange;
lastNameInput.oninput = handleLastNameChange;`},{file:"sandbox.config.json hidden",lang:"js",code:`{
  "hardReloadOnChange": true
}`},{file:"public/index.html",lang:"js",code:`<form id="form">
  <label>
    First name:
    <b id="firstNameText">Jane</b>
    <input
      id="firstNameInput"
      value="Jane"
      style="display: none">
  </label>
  <label>
    Last name:
    <b id="lastNameText">Jacobs</b>
    <input
      id="lastNameInput"
      value="Jacobs"
      style="display: none">
  </label>
  <button type="submit" id="editButton">Edit Profile</button>
  <p><i id="helloText">Hello, Jane Jacobs!</i></p>
</form>

<style>
* { box-sizing: border-box; }
body { font-family: sans-serif; margin: 20px; padding: 0; }
label { display: block; margin-bottom: 20px; }
</style>`}]}]},"choosing-the-state-structure":{title:"Choosing the State Structure",chapter:"Managing State",part:"LEARN REACT",url:"https://react.dev/learn/choosing-the-state-structure",challenges:[{n:1,title:"Fix a component that's not updating",prompt:"<p>This <code>Clock</code> component receives two props: <code>color</code> and <code>time</code>. When you select a different color in the select box, the <code>Clock</code> component receives a different <code>color</code> prop from its parent component. However, for some reason, the displayed color doesn't update. Why? Fix the problem.</p>",hint:"",files:[{file:"src/Clock.js active",lang:"js",code:`import { useState } from 'react';

export default function Clock(props) {
  const [color, setColor] = useState(props.color);
  return (
    <h1 style={{ color: color }}>
      {props.time}
    </h1>
  );
}`},{file:"src/App.js hidden",lang:"js",code:`import { useState, useEffect } from 'react';
import Clock from './Clock.js';

function useTime() {
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function App() {
  const time = useTime();
  const [color, setColor] = useState('lightcoral');
  return (
    <div>
      <p>
        Pick a color:{' '}
        <select value={color} onChange={e => setColor(e.target.value)}>
          <option value="lightcoral">lightcoral</option>
          <option value="midnightblue">midnightblue</option>
          <option value="rebeccapurple">rebeccapurple</option>
        </select>
      </p>
      <Clock color={color} time={time.toLocaleTimeString()} />
    </div>
  );
}`}],answer:"<p>The issue is that this component has <code>color</code> state initialized with the initial value of the <code>color</code> prop. But when the <code>color</code> prop changes, this does not affect the state variable! So they get out of sync. To fix this issue, remove the state variable altogether, and use the <code>color</code> prop directly.</p><p>Or, using the destructuring syntax:</p>",answerFiles:[{file:"src/Clock.js active",lang:"js",code:`import { useState } from 'react';

export default function Clock(props) {
  return (
    <h1 style={{ color: props.color }}>
      {props.time}
    </h1>
  );
}`},{file:"src/App.js hidden",lang:"js",code:`import { useState, useEffect } from 'react';
import Clock from './Clock.js';

function useTime() {
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function App() {
  const time = useTime();
  const [color, setColor] = useState('lightcoral');
  return (
    <div>
      <p>
        Pick a color:{' '}
        <select value={color} onChange={e => setColor(e.target.value)}>
          <option value="lightcoral">lightcoral</option>
          <option value="midnightblue">midnightblue</option>
          <option value="rebeccapurple">rebeccapurple</option>
        </select>
      </p>
      <Clock color={color} time={time.toLocaleTimeString()} />
    </div>
  );
}`},{file:"src/Clock.js active",lang:"js",code:`import { useState } from 'react';

export default function Clock({ color, time }) {
  return (
    <h1 style={{ color: color }}>
      {time}
    </h1>
  );
}`},{file:"src/App.js hidden",lang:"js",code:`import { useState, useEffect } from 'react';
import Clock from './Clock.js';

function useTime() {
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function App() {
  const time = useTime();
  const [color, setColor] = useState('lightcoral');
  return (
    <div>
      <p>
        Pick a color:{' '}
        <select value={color} onChange={e => setColor(e.target.value)}>
          <option value="lightcoral">lightcoral</option>
          <option value="midnightblue">midnightblue</option>
          <option value="rebeccapurple">rebeccapurple</option>
        </select>
      </p>
      <Clock color={color} time={time.toLocaleTimeString()} />
    </div>
  );
}`}]},{n:2,title:"Fix a broken packing list",prompt:"<p>This packing list has a footer that shows how many items are packed, and how many items there are overall. It seems to work at first, but it is buggy. For example, if you mark an item as packed and then delete it, the counter will not be updated correctly. Fix the counter so that it's always correct.</p>",hint:"<p>Is any state in this example redundant?</p>",files:[{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import AddItem from './AddItem.js';
import PackingList from './PackingList.js';

let nextId = 3;
const initialItems = [
  { id: 0, title: 'Warm socks', packed: true },
  { id: 1, title: 'Travel journal', packed: false },
  { id: 2, title: 'Watercolors', packed: false },
];

export default function TravelPlan() {
  const [items, setItems] = useState(initialItems);
  const [total, setTotal] = useState(3);
  const [packed, setPacked] = useState(1);

  function handleAddItem(title) {
    setTotal(total + 1);
    setItems([
      ...items,
      {
        id: nextId++,
        title: title,
        packed: false
      }
    ]);
  }

  function handleChangeItem(nextItem) {
    if (nextItem.packed) {
      setPacked(packed + 1);
    } else {
      setPacked(packed - 1);
    }
    setItems(items.map(item => {
      if (item.id === nextItem.id) {
        return nextItem;
      } else {
        return item;
      }
    }));
  }

  function handleDeleteItem(itemId) {
    setTotal(total - 1);
    setItems(
      items.filter(item => item.id !== itemId)
    );
  }

  return (
    <>
      <AddItem
        onAddItem={handleAddItem}
      />
      <PackingList
        items={items}
        onChangeItem={handleChangeItem}
        onDeleteItem={handleDeleteItem}
      />
      <hr />
      <b>{packed} out of {total} packed!</b>
    </>
  );
}`},{file:"src/AddItem.js hidden",lang:"js",code:`import { useState } from 'react';

export default function AddItem({ onAddItem }) {
  const [title, setTitle] = useState('');
  return (
    <>
      <input
        placeholder="Add item"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button onClick={() => {
        setTitle('');
        onAddItem(title);
      }}>Add</button>
    </>
  )
}`},{file:"src/PackingList.js hidden",lang:"js",code:`import { useState } from 'react';

export default function PackingList({
  items,
  onChangeItem,
  onDeleteItem
}) {
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>
          <label>
            <input
              type="checkbox"
              checked={item.packed}
              onChange={e => {
                onChangeItem({
                  ...item,
                  packed: e.target.checked
                });
              }}
            />
            {' '}
            {item.title}
          </label>
          <button onClick={() => onDeleteItem(item.id)}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}`},{file:"styles.css",lang:"css",code:`button { margin: 5px; }
li { list-style-type: none; }
ul, li { margin: 0; padding: 0; }`}],answer:"<p>Although you could carefully change each event handler to update the <code>total</code> and <code>packed</code> counters correctly, the root problem is that these state variables exist at all. They are redundant because you can always calculate the number of items (packed or total) from the <code>items</code> array itself. Remove the redundant state to fix the bug:</p><p>Notice how the event handlers are only concerned with calling <code>setItems</code> after this change. The item counts are now calculated during the next render from <code>items</code>, so they are always up-to-date.</p>",answerFiles:[{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import AddItem from './AddItem.js';
import PackingList from './PackingList.js';

let nextId = 3;
const initialItems = [
  { id: 0, title: 'Warm socks', packed: true },
  { id: 1, title: 'Travel journal', packed: false },
  { id: 2, title: 'Watercolors', packed: false },
];

export default function TravelPlan() {
  const [items, setItems] = useState(initialItems);

  const total = items.length;
  const packed = items
    .filter(item => item.packed)
    .length;

  function handleAddItem(title) {
    setItems([
      ...items,
      {
        id: nextId++,
        title: title,
        packed: false
      }
    ]);
  }

  function handleChangeItem(nextItem) {
    setItems(items.map(item => {
      if (item.id === nextItem.id) {
        return nextItem;
      } else {
        return item;
      }
    }));
  }

  function handleDeleteItem(itemId) {
    setItems(
      items.filter(item => item.id !== itemId)
    );
  }

  return (
    <>
      <AddItem
        onAddItem={handleAddItem}
      />
      <PackingList
        items={items}
        onChangeItem={handleChangeItem}
        onDeleteItem={handleDeleteItem}
      />
      <hr />
      <b>{packed} out of {total} packed!</b>
    </>
  );
}`},{file:"src/AddItem.js hidden",lang:"js",code:`import { useState } from 'react';

export default function AddItem({ onAddItem }) {
  const [title, setTitle] = useState('');
  return (
    <>
      <input
        placeholder="Add item"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button onClick={() => {
        setTitle('');
        onAddItem(title);
      }}>Add</button>
    </>
  )
}`},{file:"src/PackingList.js hidden",lang:"js",code:`import { useState } from 'react';

export default function PackingList({
  items,
  onChangeItem,
  onDeleteItem
}) {
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>
          <label>
            <input
              type="checkbox"
              checked={item.packed}
              onChange={e => {
                onChangeItem({
                  ...item,
                  packed: e.target.checked
                });
              }}
            />
            {' '}
            {item.title}
          </label>
          <button onClick={() => onDeleteItem(item.id)}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}`},{file:"styles.css",lang:"css",code:`button { margin: 5px; }
li { list-style-type: none; }
ul, li { margin: 0; padding: 0; }`}]},{n:3,title:"Fix the disappearing selection",prompt:`<p>There is a list of <code>letters</code> in state. When you hover or focus a particular letter, it gets highlighted. The currently highlighted letter is stored in the <code>highlightedLetter</code> state variable. You can "star" and "unstar" individual letters, which updates the <code>letters</code> array in state.</p><p>This code works, but there is a minor UI glitch. When you press "Star" or "Unstar", the highlighting disappears for a moment. However, it reappears as soon as you move your pointer or switch to another letter with keyboard. Why is this happening? Fix it so that the highlighting doesn't disappear after the button click.</p>`,hint:"",files:[{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import { initialLetters } from './data.js';
import Letter from './Letter.js';

export default function MailClient() {
  const [letters, setLetters] = useState(initialLetters);
  const [highlightedLetter, setHighlightedLetter] = useState(null);

  function handleHover(letter) {
    setHighlightedLetter(letter);
  }

  function handleStar(starred) {
    setLetters(letters.map(letter => {
      if (letter.id === starred.id) {
        return {
          ...letter,
          isStarred: !letter.isStarred
        };
      } else {
        return letter;
      }
    }));
  }

  return (
    <>
      <h2>Inbox</h2>
      <ul>
        {letters.map(letter => (
          <Letter
            key={letter.id}
            letter={letter}
            isHighlighted={
              letter === highlightedLetter
            }
            onHover={handleHover}
            onToggleStar={handleStar}
          />
        ))}
      </ul>
    </>
  );
}`},{file:"src/Letter.js",lang:"js",code:`export default function Letter({
  letter,
  isHighlighted,
  onHover,
  onToggleStar,
}) {
  return (
    <li
      className={
        isHighlighted ? 'highlighted' : ''
      }
      onFocus={() => {
        onHover(letter);
      }}
      onPointerMove={() => {
        onHover(letter);
      }}
    >
      <button onClick={() => {
        onToggleStar(letter);
      }}>
        {letter.isStarred ? 'Unstar' : 'Star'}
      </button>
      {letter.subject}
    </li>
  )
}`},{file:"src/data.js",lang:"js",code:`export const initialLetters = [{
  id: 0,
  subject: 'Ready for adventure?',
  isStarred: true,
}, {
  id: 1,
  subject: 'Time to check in!',
  isStarred: false,
}, {
  id: 2,
  subject: 'Festival Begins in Just SEVEN Days!',
  isStarred: false,
}];`},{file:"styles.css",lang:"css",code:`button { margin: 5px; }
li { border-radius: 5px; }
.highlighted { background: #d2eaff; }`}],answer:"<p>The problem is that you're holding the letter object in <code>highlightedLetter</code>. But you're also holding the same information in the <code>letters</code> array. So your state has duplication! When you update the <code>letters</code> array after the button click, you create a new letter object which is different from <code>highlightedLetter</code>. This is why <code>highlightedLetter === letter</code> check becomes <code>false</code>, and the highlight disappears. It reappears the next time you call <code>setHighlightedLetter</code> when the pointer moves.</p><p>To fix the issue, remove the duplication from state. Instead of storing <i>the letter itself</i> in two places, store the <code>highlightedId</code> instead. Then you can check <code>isHighlighted</code> for each letter with <code>letter.id === highlightedId</code>, which will work even if the <code>letter</code> object has changed since the last render.</p>",answerFiles:[{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import { initialLetters } from './data.js';
import Letter from './Letter.js';

export default function MailClient() {
  const [letters, setLetters] = useState(initialLetters);
  const [highlightedId, setHighlightedId ] = useState(null);

  function handleHover(letterId) {
    setHighlightedId(letterId);
  }

  function handleStar(starredId) {
    setLetters(letters.map(letter => {
      if (letter.id === starredId) {
        return {
          ...letter,
          isStarred: !letter.isStarred
        };
      } else {
        return letter;
      }
    }));
  }

  return (
    <>
      <h2>Inbox</h2>
      <ul>
        {letters.map(letter => (
          <Letter
            key={letter.id}
            letter={letter}
            isHighlighted={
              letter.id === highlightedId
            }
            onHover={handleHover}
            onToggleStar={handleStar}
          />
        ))}
      </ul>
    </>
  );
}`},{file:"src/Letter.js",lang:"js",code:`export default function Letter({
  letter,
  isHighlighted,
  onHover,
  onToggleStar,
}) {
  return (
    <li
      className={
        isHighlighted ? 'highlighted' : ''
      }
      onFocus={() => {
        onHover(letter.id);
      }}
      onPointerMove={() => {
        onHover(letter.id);
      }}
    >
      <button onClick={() => {
        onToggleStar(letter.id);
      }}>
        {letter.isStarred ? 'Unstar' : 'Star'}
      </button>
      {letter.subject}
    </li>
  )
}`},{file:"src/data.js",lang:"js",code:`export const initialLetters = [{
  id: 0,
  subject: 'Ready for adventure?',
  isStarred: true,
}, {
  id: 1,
  subject: 'Time to check in!',
  isStarred: false,
}, {
  id: 2,
  subject: 'Festival Begins in Just SEVEN Days!',
  isStarred: false,
}];`},{file:"styles.css",lang:"css",code:`button { margin: 5px; }
li { border-radius: 5px; }
.highlighted { background: #d2eaff; }`}]},{n:4,title:"Implement multiple selection",prompt:"<p>In this example, each <code>Letter</code> has an <code>isSelected</code> prop and an <code>onToggle</code> handler that marks it as selected. This works, but the state is stored as a <code>selectedId</code> (either <code>null</code> or an ID), so only one letter can get selected at any given time.</p><p>Change the state structure to support multiple selection. (How would you structure it? Think about this before writing the code.) Each checkbox should become independent from the others. Clicking a selected letter should uncheck it. Finally, the footer should show the correct number of the selected items.</p>",hint:'<p>Instead of a single selected ID, you might want to hold an array or a <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set" target="_blank" rel="noopener noreferrer">Set</a> of selected IDs in state.</p>',files:[{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import { letters } from './data.js';
import Letter from './Letter.js';

export default function MailClient() {
  const [selectedId, setSelectedId] = useState(null);

  // TODO: allow multiple selection
  const selectedCount = 1;

  function handleToggle(toggledId) {
    // TODO: allow multiple selection
    setSelectedId(toggledId);
  }

  return (
    <>
      <h2>Inbox</h2>
      <ul>
        {letters.map(letter => (
          <Letter
            key={letter.id}
            letter={letter}
            isSelected={
              // TODO: allow multiple selection
              letter.id === selectedId
            }
            onToggle={handleToggle}
          />
        ))}
        <hr />
        <p>
          <b>
            You selected {selectedCount} letters
          </b>
        </p>
      </ul>
    </>
  );
}`},{file:"src/Letter.js",lang:"js",code:`export default function Letter({
  letter,
  onToggle,
  isSelected,
}) {
  return (
    <li className={
      isSelected ? 'selected' : ''
    }>
      <label>
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => {
            onToggle(letter.id);
          }}
        />
        {letter.subject}
      </label>
    </li>
  )
}`},{file:"src/data.js",lang:"js",code:`export const letters = [{
  id: 0,
  subject: 'Ready for adventure?',
  isStarred: true,
}, {
  id: 1,
  subject: 'Time to check in!',
  isStarred: false,
}, {
  id: 2,
  subject: 'Festival Begins in Just SEVEN Days!',
  isStarred: false,
}];`},{file:"styles.css",lang:"css",code:`input { margin: 5px; }
li { border-radius: 5px; }
label { width: 100%; padding: 5px; display: inline-block; }
.selected { background: #d2eaff; }`}],answer:`<p>Instead of a single <code>selectedId</code>, keep a <code>selectedIds</code> <i>array</i> in state. For example, if you select the first and the last letter, it would contain <code>[0, 2]</code>. When nothing is selected, it would be an empty <code>[]</code> array:</p><p>One minor downside of using an array is that for each item, you're calling <code>selectedIds.includes(letter.id)</code> to check whether it's selected. If the array is very large, this can become a performance problem because array search with <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes" target="_blank" rel="noopener noreferrer"><code>includes()</code></a> takes linear time, and you're doing this search for each individual item.</p><p>To fix this, you can hold a <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set" target="_blank" rel="noopener noreferrer">Set</a> in state instead, which provides a fast <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/has" target="_blank" rel="noopener noreferrer"><code>has()</code></a> operation:</p><p>Now each item does a <code>selectedIds.has(letter.id)</code> check, which is very fast.</p><p>Keep in mind that you <a href="/learn/updating-objects-in-state" target="_blank" rel="noopener noreferrer">should not mutate objects in state</a>, and that includes Sets, too. This is why the <code>handleToggle</code> function creates a <i>copy</i> of the Set first, and then updates that copy.</p>`,answerFiles:[{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import { letters } from './data.js';
import Letter from './Letter.js';

export default function MailClient() {
  const [selectedIds, setSelectedIds] = useState([]);

  const selectedCount = selectedIds.length;

  function handleToggle(toggledId) {
    // Was it previously selected?
    if (selectedIds.includes(toggledId)) {
      // Then remove this ID from the array.
      setSelectedIds(selectedIds.filter(id =>
        id !== toggledId
      ));
    } else {
      // Otherwise, add this ID to the array.
      setSelectedIds([
        ...selectedIds,
        toggledId
      ]);
    }
  }

  return (
    <>
      <h2>Inbox</h2>
      <ul>
        {letters.map(letter => (
          <Letter
            key={letter.id}
            letter={letter}
            isSelected={
              selectedIds.includes(letter.id)
            }
            onToggle={handleToggle}
          />
        ))}
        <hr />
        <p>
          <b>
            You selected {selectedCount} letters
          </b>
        </p>
      </ul>
    </>
  );
}`},{file:"src/Letter.js",lang:"js",code:`export default function Letter({
  letter,
  onToggle,
  isSelected,
}) {
  return (
    <li className={
      isSelected ? 'selected' : ''
    }>
      <label>
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => {
            onToggle(letter.id);
          }}
        />
        {letter.subject}
      </label>
    </li>
  )
}`},{file:"src/data.js",lang:"js",code:`export const letters = [{
  id: 0,
  subject: 'Ready for adventure?',
  isStarred: true,
}, {
  id: 1,
  subject: 'Time to check in!',
  isStarred: false,
}, {
  id: 2,
  subject: 'Festival Begins in Just SEVEN Days!',
  isStarred: false,
}];`},{file:"styles.css",lang:"css",code:`input { margin: 5px; }
li { border-radius: 5px; }
label { width: 100%; padding: 5px; display: inline-block; }
.selected { background: #d2eaff; }`},{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import { letters } from './data.js';
import Letter from './Letter.js';

export default function MailClient() {
  const [selectedIds, setSelectedIds] = useState(
    new Set()
  );

  const selectedCount = selectedIds.size;

  function handleToggle(toggledId) {
    // Create a copy (to avoid mutation).
    const nextIds = new Set(selectedIds);
    if (nextIds.has(toggledId)) {
      nextIds.delete(toggledId);
    } else {
      nextIds.add(toggledId);
    }
    setSelectedIds(nextIds);
  }

  return (
    <>
      <h2>Inbox</h2>
      <ul>
        {letters.map(letter => (
          <Letter
            key={letter.id}
            letter={letter}
            isSelected={
              selectedIds.has(letter.id)
            }
            onToggle={handleToggle}
          />
        ))}
        <hr />
        <p>
          <b>
            You selected {selectedCount} letters
          </b>
        </p>
      </ul>
    </>
  );
}`},{file:"src/Letter.js",lang:"js",code:`export default function Letter({
  letter,
  onToggle,
  isSelected,
}) {
  return (
    <li className={
      isSelected ? 'selected' : ''
    }>
      <label>
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => {
            onToggle(letter.id);
          }}
        />
        {letter.subject}
      </label>
    </li>
  )
}`},{file:"src/data.js",lang:"js",code:`export const letters = [{
  id: 0,
  subject: 'Ready for adventure?',
  isStarred: true,
}, {
  id: 1,
  subject: 'Time to check in!',
  isStarred: false,
}, {
  id: 2,
  subject: 'Festival Begins in Just SEVEN Days!',
  isStarred: false,
}];`},{file:"styles.css",lang:"css",code:`input { margin: 5px; }
li { border-radius: 5px; }
label { width: 100%; padding: 5px; display: inline-block; }
.selected { background: #d2eaff; }`}]}]},"sharing-state-between-components":{title:"Sharing State Between Components",chapter:"Managing State",part:"LEARN REACT",url:"https://react.dev/learn/sharing-state-between-components",challenges:[{n:1,title:"Synced inputs",prompt:"<p>These two inputs are independent. Make them stay in sync: editing one input should update the other input with the same text, and vice versa.</p>",hint:"<p>You'll need to lift their state up into the parent component.</p>",files:[{file:"App.js",lang:"js",code:`import { useState } from 'react';

export default function SyncedInputs() {
  return (
    <>
      <Input label="First input" />
      <Input label="Second input" />
    </>
  );
}

function Input({ label }) {
  const [text, setText] = useState('');

  function handleChange(e) {
    setText(e.target.value);
  }

  return (
    <label>
      {label}
      {' '}
      <input
        value={text}
        onChange={handleChange}
      />
    </label>
  );
}`},{file:"styles.css",lang:"css",code:`input { margin: 5px; }
label { display: block; }`}],answer:"<p>Move the <code>text</code> state variable into the parent component along with the <code>handleChange</code> handler. Then pass them down as props to both of the <code>Input</code> components. This will keep them in sync.</p>",answerFiles:[{file:"App.js",lang:"js",code:`import { useState } from 'react';

export default function SyncedInputs() {
  const [text, setText] = useState('');

  function handleChange(e) {
    setText(e.target.value);
  }

  return (
    <>
      <Input
        label="First input"
        value={text}
        onChange={handleChange}
      />
      <Input
        label="Second input"
        value={text}
        onChange={handleChange}
      />
    </>
  );
}

function Input({ label, value, onChange }) {
  return (
    <label>
      {label}
      {' '}
      <input
        value={value}
        onChange={onChange}
      />
    </label>
  );
}`},{file:"styles.css",lang:"css",code:`input { margin: 5px; }
label { display: block; }`}]},{n:2,title:"Filtering a list",prompt:`<p>In this example, the <code>SearchBar</code> has its own <code>query</code> state that controls the text input. Its parent <code>FilterableList</code> component displays a <code>List</code> of items, but it doesn't take the search query into account.</p><p>Use the <code>filterItems(foods, query)</code> function to filter the list according to the search query. To test your changes, verify that typing "s" into the input filters down the list to "Sushi", "Shish kebab", and "Dim sum".</p><p>Note that <code>filterItems</code> is already implemented and imported so you don't need to write it yourself!</p>`,hint:"<p>You will want to remove the <code>query</code> state and the <code>handleChange</code> handler from the <code>SearchBar</code>, and move them to the <code>FilterableList</code>. Then pass them down to <code>SearchBar</code> as <code>query</code> and <code>onChange</code> props.</p>",files:[{file:"App.js",lang:"js",code:`import { useState } from 'react';
import { foods, filterItems } from './data.js';

export default function FilterableList() {
  return (
    <>
      <SearchBar />
      <hr />
      <List items={foods} />
    </>
  );
}

function SearchBar() {
  const [query, setQuery] = useState('');

  function handleChange(e) {
    setQuery(e.target.value);
  }

  return (
    <label>
      Search:{' '}
      <input
        value={query}
        onChange={handleChange}
      />
    </label>
  );
}

function List({ items }) {
  return (
    <table>
      <tbody>
        {items.map(food => (
          <tr key={food.id}>
            <td>{food.name}</td>
            <td>{food.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}`},{file:"src/data.js",lang:"js",code:`export function filterItems(items, query) {
  query = query.toLowerCase();
  return items.filter(item =>
    item.name.split(' ').some(word =>
      word.toLowerCase().startsWith(query)
    )
  );
}

export const foods = [{
  id: 0,
  name: 'Sushi',
  description: 'Sushi is a traditional Japanese dish of prepared vinegared rice'
}, {
  id: 1,
  name: 'Dal',
  description: 'The most common way of preparing dal is in the form of a soup to which onions, tomatoes and various spices may be added'
}, {
  id: 2,
  name: 'Pierogi',
  description: 'Pierogi are filled dumplings made by wrapping unleavened dough around a savoury or sweet filling and cooking in boiling water'
}, {
  id: 3,
  name: 'Shish kebab',
  description: 'Shish kebab is a popular meal of skewered and grilled cubes of meat.'
}, {
  id: 4,
  name: 'Dim sum',
  description: 'Dim sum is a large range of small dishes that Cantonese people traditionally enjoy in restaurants for breakfast and lunch'
}];`}],answer:"<p>Lift the <code>query</code> state up into the <code>FilterableList</code> component. Call <code>filterItems(foods, query)</code> to get the filtered list and pass it down to the <code>List</code>. Now changing the query input is reflected in the list:</p>",answerFiles:[{file:"App.js",lang:"js",code:`import { useState } from 'react';
import { foods, filterItems } from './data.js';

export default function FilterableList() {
  const [query, setQuery] = useState('');
  const results = filterItems(foods, query);

  function handleChange(e) {
    setQuery(e.target.value);
  }

  return (
    <>
      <SearchBar
        query={query}
        onChange={handleChange}
      />
      <hr />
      <List items={results} />
    </>
  );
}

function SearchBar({ query, onChange }) {
  return (
    <label>
      Search:{' '}
      <input
        value={query}
        onChange={onChange}
      />
    </label>
  );
}

function List({ items }) {
  return (
    <table>
      <tbody>
        {items.map(food => (
          <tr key={food.id}>
            <td>{food.name}</td>
            <td>{food.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}`},{file:"src/data.js",lang:"js",code:`export function filterItems(items, query) {
  query = query.toLowerCase();
  return items.filter(item =>
    item.name.split(' ').some(word =>
      word.toLowerCase().startsWith(query)
    )
  );
}

export const foods = [{
  id: 0,
  name: 'Sushi',
  description: 'Sushi is a traditional Japanese dish of prepared vinegared rice'
}, {
  id: 1,
  name: 'Dal',
  description: 'The most common way of preparing dal is in the form of a soup to which onions, tomatoes and various spices may be added'
}, {
  id: 2,
  name: 'Pierogi',
  description: 'Pierogi are filled dumplings made by wrapping unleavened dough around a savoury or sweet filling and cooking in boiling water'
}, {
  id: 3,
  name: 'Shish kebab',
  description: 'Shish kebab is a popular meal of skewered and grilled cubes of meat.'
}, {
  id: 4,
  name: 'Dim sum',
  description: 'Dim sum is a large range of small dishes that Cantonese people traditionally enjoy in restaurants for breakfast and lunch'
}];`}]}]},"preserving-and-resetting-state":{title:"Preserving and Resetting State",chapter:"Managing State",part:"LEARN REACT",url:"https://react.dev/learn/preserving-and-resetting-state",challenges:[{n:1,title:"Fix disappearing input text",prompt:"<p>This example shows a message when you press the button. However, pressing the button also accidentally resets the input. Why does this happen? Fix it so that pressing the button does not reset the input text.</p>",hint:"",files:[{file:"src/App.js",lang:"js",code:`import { useState } from 'react';

export default function App() {
  const [showHint, setShowHint] = useState(false);
  if (showHint) {
    return (
      <div>
        <p><i>Hint: Your favorite city?</i></p>
        <Form />
        <button onClick={() => {
          setShowHint(false);
        }}>Hide hint</button>
      </div>
    );
  }
  return (
    <div>
      <Form />
      <button onClick={() => {
        setShowHint(true);
      }}>Show hint</button>
    </div>
  );
}

function Form() {
  const [text, setText] = useState('');
  return (
    <textarea
      value={text}
      onChange={e => setText(e.target.value)}
    />
  );
}`},{file:"styles.css",lang:"css",code:"textarea { display: block; margin: 10px 0; }"}],answer:"<p>The problem is that <code>Form</code> is rendered in different positions. In the <code>if</code> branch, it is the second child of the <code>&lt;div&gt;</code>, but in the <code>else</code> branch, it is the first child. Therefore, the component type in each position changes. The first position changes between holding a <code>p</code> and a <code>Form</code>, while the second position changes between holding a <code>Form</code> and a <code>button</code>. React resets the state every time the component type changes.</p><p>The easiest solution is to unify the branches so that <code>Form</code> always renders in the same position:</p><p>Technically, you could also add <code>null</code> before <code>&lt;Form /&gt;</code> in the <code>else</code> branch to match the <code>if</code> branch structure:</p><p>This way, <code>Form</code> is always the second child, so it stays in the same position and keeps its state. But this approach is much less obvious and introduces a risk that someone else will remove that <code>null</code>.</p>",answerFiles:[{file:"src/App.js",lang:"js",code:`import { useState } from 'react';

export default function App() {
  const [showHint, setShowHint] = useState(false);
  return (
    <div>
      {showHint &&
        <p><i>Hint: Your favorite city?</i></p>
      }
      <Form />
      {showHint ? (
        <button onClick={() => {
          setShowHint(false);
        }}>Hide hint</button>
      ) : (
        <button onClick={() => {
          setShowHint(true);
        }}>Show hint</button>
      )}
    </div>
  );
}

function Form() {
  const [text, setText] = useState('');
  return (
    <textarea
      value={text}
      onChange={e => setText(e.target.value)}
    />
  );
}`},{file:"styles.css",lang:"css",code:"textarea { display: block; margin: 10px 0; }"},{file:"src/App.js",lang:"js",code:`import { useState } from 'react';

export default function App() {
  const [showHint, setShowHint] = useState(false);
  if (showHint) {
    return (
      <div>
        <p><i>Hint: Your favorite city?</i></p>
        <Form />
        <button onClick={() => {
          setShowHint(false);
        }}>Hide hint</button>
      </div>
    );
  }
  return (
    <div>
      {null}
      <Form />
      <button onClick={() => {
        setShowHint(true);
      }}>Show hint</button>
    </div>
  );
}

function Form() {
  const [text, setText] = useState('');
  return (
    <textarea
      value={text}
      onChange={e => setText(e.target.value)}
    />
  );
}`},{file:"styles.css",lang:"css",code:"textarea { display: block; margin: 10px 0; }"}]},{n:2,title:"Swap two form fields",prompt:'<p>This form lets you enter first and last name. It also has a checkbox controlling which field goes first. When you tick the checkbox, the "Last name" field will appear before the "First name" field.</p><p>It almost works, but there is a bug. If you fill in the "First name" input and tick the checkbox, the text will stay in the first input (which is now "Last name"). Fix it so that the input text <i>also</i> moves when you reverse the order.</p>',hint:"<p>It seems like for these fields, their position within the parent is not enough. Is there some way to tell React how to match up the state between re-renders?</p>",files:[{file:"src/App.js",lang:"js",code:`import { useState } from 'react';

export default function App() {
  const [reverse, setReverse] = useState(false);
  let checkbox = (
    <label>
      <input
        type="checkbox"
        checked={reverse}
        onChange={e => setReverse(e.target.checked)}
      />
      Reverse order
    </label>
  );
  if (reverse) {
    return (
      <>
        <Field label="Last name" />
        <Field label="First name" />
        {checkbox}
      </>
    );
  } else {
    return (
      <>
        <Field label="First name" />
        <Field label="Last name" />
        {checkbox}
      </>
    );
  }
}

function Field({ label }) {
  const [text, setText] = useState('');
  return (
    <label>
      {label}:{' '}
      <input
        type="text"
        value={text}
        placeholder={label}
        onChange={e => setText(e.target.value)}
      />
    </label>
  );
}`},{file:"styles.css",lang:"css",code:"label { display: block; margin: 10px 0; }"}],answer:'<p>Give a <code>key</code> to both <code>&lt;Field&gt;</code> components in both <code>if</code> and <code>else</code> branches. This tells React how to "match up" the correct state for either <code>&lt;Field&gt;</code> even if their order within the parent changes:</p>',answerFiles:[{file:"src/App.js",lang:"js",code:`import { useState } from 'react';

export default function App() {
  const [reverse, setReverse] = useState(false);
  let checkbox = (
    <label>
      <input
        type="checkbox"
        checked={reverse}
        onChange={e => setReverse(e.target.checked)}
      />
      Reverse order
    </label>
  );
  if (reverse) {
    return (
      <>
        <Field key="lastName" label="Last name" />
        <Field key="firstName" label="First name" />
        {checkbox}
      </>
    );
  } else {
    return (
      <>
        <Field key="firstName" label="First name" />
        <Field key="lastName" label="Last name" />
        {checkbox}
      </>
    );
  }
}

function Field({ label }) {
  const [text, setText] = useState('');
  return (
    <label>
      {label}:{' '}
      <input
        type="text"
        value={text}
        placeholder={label}
        onChange={e => setText(e.target.value)}
      />
    </label>
  );
}`},{file:"styles.css",lang:"css",code:"label { display: block; margin: 10px 0; }"}]},{n:3,title:"Reset a detail form",prompt:`<p>This is an editable contact list. You can edit the selected contact's details and then either press "Save" to update it, or "Reset" to undo your changes.</p><p>When you select a different contact (for example, Alice), the state updates but the form keeps showing the previous contact's details. Fix it so that the form gets reset when the selected contact changes.</p>`,hint:"",files:[{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import ContactList from './ContactList.js';
import EditContact from './EditContact.js';

export default function ContactManager() {
  const [
    contacts,
    setContacts
  ] = useState(initialContacts);
  const [
    selectedId,
    setSelectedId
  ] = useState(0);
  const selectedContact = contacts.find(c =>
    c.id === selectedId
  );

  function handleSave(updatedData) {
    const nextContacts = contacts.map(c => {
      if (c.id === updatedData.id) {
        return updatedData;
      } else {
        return c;
      }
    });
    setContacts(nextContacts);
  }

  return (
    <div>
      <ContactList
        contacts={contacts}
        selectedId={selectedId}
        onSelect={id => setSelectedId(id)}
      />
      <hr />
      <EditContact
        initialData={selectedContact}
        onSave={handleSave}
      />
    </div>
  )
}

const initialContacts = [
  { id: 0, name: 'Taylor', email: 'taylor@mail.com' },
  { id: 1, name: 'Alice', email: 'alice@mail.com' },
  { id: 2, name: 'Bob', email: 'bob@mail.com' }
];`},{file:"src/ContactList.js",lang:"js",code:`export default function ContactList({
  contacts,
  selectedId,
  onSelect
}) {
  return (
    <section>
      <ul>
        {contacts.map(contact =>
          <li key={contact.id}>
            <button onClick={() => {
              onSelect(contact.id);
            }}>
              {contact.id === selectedId ?
                <b>{contact.name}</b> :
                contact.name
              }
            </button>
          </li>
        )}
      </ul>
    </section>
  );
}`},{file:"src/EditContact.js",lang:"js",code:`import { useState } from 'react';

export default function EditContact({ initialData, onSave }) {
  const [name, setName] = useState(initialData.name);
  const [email, setEmail] = useState(initialData.email);
  return (
    <section>
      <label>
        Name:{' '}
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
        />
      </label>
      <label>
        Email:{' '}
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
      </label>
      <button onClick={() => {
        const updatedData = {
          id: initialData.id,
          name: name,
          email: email
        };
        onSave(updatedData);
      }}>
        Save
      </button>
      <button onClick={() => {
        setName(initialData.name);
        setEmail(initialData.email);
      }}>
        Reset
      </button>
    </section>
  );
}`},{file:"styles.css",lang:"css",code:`ul, li {
  list-style: none;
  margin: 0;
  padding: 0;
}
li { display: inline-block; }
li button {
  padding: 10px;
}
label {
  display: block;
  margin: 10px 0;
}
button {
  margin-right: 10px;
  margin-bottom: 10px;
}`}],answer:"<p>Give <code>key={selectedId}</code> to the <code>EditContact</code> component. This way, switching between different contacts will reset the form:</p>",answerFiles:[{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import ContactList from './ContactList.js';
import EditContact from './EditContact.js';

export default function ContactManager() {
  const [
    contacts,
    setContacts
  ] = useState(initialContacts);
  const [
    selectedId,
    setSelectedId
  ] = useState(0);
  const selectedContact = contacts.find(c =>
    c.id === selectedId
  );

  function handleSave(updatedData) {
    const nextContacts = contacts.map(c => {
      if (c.id === updatedData.id) {
        return updatedData;
      } else {
        return c;
      }
    });
    setContacts(nextContacts);
  }

  return (
    <div>
      <ContactList
        contacts={contacts}
        selectedId={selectedId}
        onSelect={id => setSelectedId(id)}
      />
      <hr />
      <EditContact
        key={selectedId}
        initialData={selectedContact}
        onSave={handleSave}
      />
    </div>
  )
}

const initialContacts = [
  { id: 0, name: 'Taylor', email: 'taylor@mail.com' },
  { id: 1, name: 'Alice', email: 'alice@mail.com' },
  { id: 2, name: 'Bob', email: 'bob@mail.com' }
];`},{file:"src/ContactList.js",lang:"js",code:`export default function ContactList({
  contacts,
  selectedId,
  onSelect
}) {
  return (
    <section>
      <ul>
        {contacts.map(contact =>
          <li key={contact.id}>
            <button onClick={() => {
              onSelect(contact.id);
            }}>
              {contact.id === selectedId ?
                <b>{contact.name}</b> :
                contact.name
              }
            </button>
          </li>
        )}
      </ul>
    </section>
  );
}`},{file:"src/EditContact.js",lang:"js",code:`import { useState } from 'react';

export default function EditContact({ initialData, onSave }) {
  const [name, setName] = useState(initialData.name);
  const [email, setEmail] = useState(initialData.email);
  return (
    <section>
      <label>
        Name:{' '}
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
        />
      </label>
      <label>
        Email:{' '}
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
      </label>
      <button onClick={() => {
        const updatedData = {
          id: initialData.id,
          name: name,
          email: email
        };
        onSave(updatedData);
      }}>
        Save
      </button>
      <button onClick={() => {
        setName(initialData.name);
        setEmail(initialData.email);
      }}>
        Reset
      </button>
    </section>
  );
}`},{file:"styles.css",lang:"css",code:`ul, li {
  list-style: none;
  margin: 0;
  padding: 0;
}
li { display: inline-block; }
li button {
  padding: 10px;
}
label {
  display: block;
  margin: 10px 0;
}
button {
  margin-right: 10px;
  margin-bottom: 10px;
}`}]},{n:4,title:"Clear an image while it's loading",prompt:`<p>When you press "Next", the browser starts loading the next image. However, because it's displayed in the same <code>&lt;img&gt;</code> tag, by default you would still see the previous image until the next one loads. This may be undesirable if it's important for the text to always match the image. Change it so that the moment you press "Next", the previous image immediately clears.</p>`,hint:"<p>Is there a way to tell React to re-create the DOM instead of reusing it?</p>",files:[{file:"App.js",lang:"js",code:`import { useState } from 'react';

export default function Gallery() {
  const [index, setIndex] = useState(0);
  const hasNext = index < images.length - 1;

  function handleClick() {
    if (hasNext) {
      setIndex(index + 1);
    } else {
      setIndex(0);
    }
  }

  let image = images[index];
  return (
    <>
      <button onClick={handleClick}>
        Next
      </button>
      <h3>
        Image {index + 1} of {images.length}
      </h3>
      <img src={image.src} />
      <p>
        {image.place}
      </p>
    </>
  );
}

let images = [{
  place: 'Penang, Malaysia',
  src: 'https://react.dev/images/docs/scientists/FJeJR8M.jpg'
}, {
  place: 'Lisbon, Portugal',
  src: 'https://react.dev/images/docs/scientists/dB2LRbj.jpg'
}, {
  place: 'Bilbao, Spain',
  src: 'https://react.dev/images/docs/scientists/z08o2TS.jpg'
}, {
  place: 'Valparaíso, Chile',
  src: 'https://react.dev/images/docs/scientists/Y3utgTi.jpg'
}, {
  place: 'Schwyz, Switzerland',
  src: 'https://react.dev/images/docs/scientists/JBbMpWY.jpg'
}, {
  place: 'Prague, Czechia',
  src: 'https://react.dev/images/docs/scientists/QwUKKmF.jpg'
}, {
  place: 'Ljubljana, Slovenia',
  src: 'https://react.dev/images/docs/scientists/3aIiwfm.jpg'
}];`},{file:"styles.css",lang:"css",code:"img { width: 150px; height: 150px; }"}],answer:"<p>You can provide a <code>key</code> to the <code>&lt;img&gt;</code> tag. When that <code>key</code> changes, React will re-create the <code>&lt;img&gt;</code> DOM node from scratch. This causes a brief flash when each image loads, so it's not something you'd want to do for every image in your app. But it makes sense if you want to ensure the image always matches the text.</p>",answerFiles:[{file:"App.js",lang:"js",code:`import { useState } from 'react';

export default function Gallery() {
  const [index, setIndex] = useState(0);
  const hasNext = index < images.length - 1;

  function handleClick() {
    if (hasNext) {
      setIndex(index + 1);
    } else {
      setIndex(0);
    }
  }

  let image = images[index];
  return (
    <>
      <button onClick={handleClick}>
        Next
      </button>
      <h3>
        Image {index + 1} of {images.length}
      </h3>
      <img key={image.src} src={image.src} />
      <p>
        {image.place}
      </p>
    </>
  );
}

let images = [{
  place: 'Penang, Malaysia',
  src: 'https://react.dev/images/docs/scientists/FJeJR8M.jpg'
}, {
  place: 'Lisbon, Portugal',
  src: 'https://react.dev/images/docs/scientists/dB2LRbj.jpg'
}, {
  place: 'Bilbao, Spain',
  src: 'https://react.dev/images/docs/scientists/z08o2TS.jpg'
}, {
  place: 'Valparaíso, Chile',
  src: 'https://react.dev/images/docs/scientists/Y3utgTi.jpg'
}, {
  place: 'Schwyz, Switzerland',
  src: 'https://react.dev/images/docs/scientists/JBbMpWY.jpg'
}, {
  place: 'Prague, Czechia',
  src: 'https://react.dev/images/docs/scientists/QwUKKmF.jpg'
}, {
  place: 'Ljubljana, Slovenia',
  src: 'https://react.dev/images/docs/scientists/3aIiwfm.jpg'
}];`},{file:"styles.css",lang:"css",code:"img { width: 150px; height: 150px; }"}]},{n:5,title:"Fix misplaced state in the list",prompt:`<p>In this list, each <code>Contact</code> has state that determines whether "Show email" has been pressed for it. Press "Show email" for Alice, and then tick the "Show in reverse order" checkbox. You will notice that it's _Taylor's_ email that is expanded now, but Alice's--which has moved to the bottom--appears collapsed.</p><p>Fix it so that the expanded state is associated with each contact, regardless of the chosen ordering.</p>`,hint:"",files:[{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import Contact from './Contact.js';

export default function ContactList() {
  const [reverse, setReverse] = useState(false);

  const displayedContacts = [...contacts];
  if (reverse) {
    displayedContacts.reverse();
  }

  return (
    <>
      <label>
        <input
          type="checkbox"
          checked={reverse}
          onChange={e => {
            setReverse(e.target.checked)
          }}
        />{' '}
        Show in reverse order
      </label>
      <ul>
        {displayedContacts.map((contact, i) =>
          <li key={i}>
            <Contact contact={contact} />
          </li>
        )}
      </ul>
    </>
  );
}

const contacts = [
  { id: 0, name: 'Alice', email: 'alice@mail.com' },
  { id: 1, name: 'Bob', email: 'bob@mail.com' },
  { id: 2, name: 'Taylor', email: 'taylor@mail.com' }
];`},{file:"src/Contact.js",lang:"js",code:`import { useState } from 'react';

export default function Contact({ contact }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <>
      <p><b>{contact.name}</b></p>
      {expanded &&
        <p><i>{contact.email}</i></p>
      }
      <button onClick={() => {
        setExpanded(!expanded);
      }}>
        {expanded ? 'Hide' : 'Show'} email
      </button>
    </>
  );
}`},{file:"styles.css",lang:"css",code:`ul, li {
  list-style: none;
  margin: 0;
  padding: 0;
}
li {
  margin-bottom: 20px;
}
label {
  display: block;
  margin: 10px 0;
}
button {
  margin-right: 10px;
  margin-bottom: 10px;
}`}],answer:`<p>The problem is that this example was using index as a <code>key</code>:</p><pre class="chpre" data-lang="js"><code>{displayedContacts.map((contact, i) =&gt;
  &lt;li key={i}&gt;</code></pre><p>However, you want the state to be associated with _each particular contact_.</p><p>Using the contact ID as a <code>key</code> instead fixes the issue:</p><p>State is associated with the tree position. A <code>key</code> lets you specify a named position instead of relying on order.</p>`,answerFiles:[{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import Contact from './Contact.js';

export default function ContactList() {
  const [reverse, setReverse] = useState(false);

  const displayedContacts = [...contacts];
  if (reverse) {
    displayedContacts.reverse();
  }

  return (
    <>
      <label>
        <input
          type="checkbox"
          checked={reverse}
          onChange={e => {
            setReverse(e.target.checked)
          }}
        />{' '}
        Show in reverse order
      </label>
      <ul>
        {displayedContacts.map(contact =>
          <li key={contact.id}>
            <Contact contact={contact} />
          </li>
        )}
      </ul>
    </>
  );
}

const contacts = [
  { id: 0, name: 'Alice', email: 'alice@mail.com' },
  { id: 1, name: 'Bob', email: 'bob@mail.com' },
  { id: 2, name: 'Taylor', email: 'taylor@mail.com' }
];`},{file:"src/Contact.js",lang:"js",code:`import { useState } from 'react';

export default function Contact({ contact }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <>
      <p><b>{contact.name}</b></p>
      {expanded &&
        <p><i>{contact.email}</i></p>
      }
      <button onClick={() => {
        setExpanded(!expanded);
      }}>
        {expanded ? 'Hide' : 'Show'} email
      </button>
    </>
  );
}`},{file:"styles.css",lang:"css",code:`ul, li {
  list-style: none;
  margin: 0;
  padding: 0;
}
li {
  margin-bottom: 20px;
}
label {
  display: block;
  margin: 10px 0;
}
button {
  margin-right: 10px;
  margin-bottom: 10px;
}`}]}]},"extracting-state-logic-into-a-reducer":{title:"Extracting State Logic into a Reducer",chapter:"Managing State",part:"LEARN REACT",url:"https://react.dev/learn/extracting-state-logic-into-a-reducer",challenges:[{n:1,title:"Dispatch actions from event handlers",prompt:"<p>Currently, the event handlers in <code>ContactList.js</code> and <code>Chat.js</code> have <code>// TODO</code> comments. This is why typing into the input doesn't work, and clicking on the buttons doesn't change the selected recipient.</p><p>Replace these two <code>// TODO</code>s with the code to <code>dispatch</code> the corresponding actions. To see the expected shape and the type of the actions, check the reducer in <code>messengerReducer.js</code>. The reducer is already written so you won't need to change it. You only need to dispatch the actions in <code>ContactList.js</code> and <code>Chat.js</code>.</p>",hint:`<p>The <code>dispatch</code> function is already available in both of these components because it was passed as a prop. So you need to call <code>dispatch</code> with the corresponding action object.</p><p>To check the action object shape, you can look at the reducer and see which <code>action</code> fields it expects to see. For example, the <code>changed_selection</code> case in the reducer looks like this:</p><pre class="chpre" data-lang="js"><code>case 'changed_selection': {
  return {
    ...state,
    selectedId: action.contactId
  };
}</code></pre><p>This means that your action object should have a <code>type: 'changed_selection'</code>. You also see the <code>action.contactId</code> being used, so you need to include a <code>contactId</code> property into your action.</p>`,files:[{file:"src/App.js",lang:"js",code:`import { useReducer } from 'react';
import Chat from './Chat.js';
import ContactList from './ContactList.js';
import { initialState, messengerReducer } from './messengerReducer';

export default function Messenger() {
  const [state, dispatch] = useReducer(messengerReducer, initialState);
  const message = state.message;
  const contact = contacts.find((c) => c.id === state.selectedId);
  return (
    <div>
      <ContactList
        contacts={contacts}
        selectedId={state.selectedId}
        dispatch={dispatch}
      />
      <Chat
        key={contact.id}
        message={message}
        contact={contact}
        dispatch={dispatch}
      />
    </div>
  );
}

const contacts = [
  {id: 0, name: 'Taylor', email: 'taylor@mail.com'},
  {id: 1, name: 'Alice', email: 'alice@mail.com'},
  {id: 2, name: 'Bob', email: 'bob@mail.com'},
];`},{file:"src/messengerReducer.js",lang:"js",code:`export const initialState = {
  selectedId: 0,
  message: 'Hello',
};

export function messengerReducer(state, action) {
  switch (action.type) {
    case 'changed_selection': {
      return {
        ...state,
        selectedId: action.contactId,
        message: '',
      };
    }
    case 'edited_message': {
      return {
        ...state,
        message: action.message,
      };
    }
    default: {
      throw Error('Unknown action: ' + action.type);
    }
  }
}`},{file:"src/ContactList.js",lang:"js",code:`export default function ContactList({contacts, selectedId, dispatch}) {
  return (
    <section className="contact-list">
      <ul>
        {contacts.map((contact) => (
          <li key={contact.id}>
            <button
              onClick={() => {
                // TODO: dispatch changed_selection
              }}>
              {selectedId === contact.id ? <b>{contact.name}</b> : contact.name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}`},{file:"src/Chat.js",lang:"js",code:`import { useState } from 'react';

export default function Chat({contact, message, dispatch}) {
  return (
    <section className="chat">
      <textarea
        value={message}
        placeholder={'Chat to ' + contact.name}
        onChange={(e) => {
          // TODO: dispatch edited_message
          // (Read the input value from e.target.value)
        }}
      />
      <br />
      <button>Send to {contact.email}</button>
    </section>
  );
}`},{file:"styles.css",lang:"css",code:`.chat,
.contact-list {
  float: left;
  margin-bottom: 20px;
}
ul,
li {
  list-style: none;
  margin: 0;
  padding: 0;
}
li button {
  width: 100px;
  padding: 10px;
  margin-right: 10px;
}
textarea {
  height: 150px;
}`}],answer:`<p>From the reducer code, you can infer that actions need to look like this:</p><pre class="chpre" data-lang="js"><code>// When the user presses "Alice"
dispatch({
  type: 'changed_selection',
  contactId: 1,
});

// When user types "Hello!"
dispatch({
  type: 'edited_message',
  message: 'Hello!',
});</code></pre><p>Here is the example updated to dispatch the corresponding messages:</p>`,answerFiles:[{file:"src/App.js",lang:"js",code:`import { useReducer } from 'react';
import Chat from './Chat.js';
import ContactList from './ContactList.js';
import { initialState, messengerReducer } from './messengerReducer';

export default function Messenger() {
  const [state, dispatch] = useReducer(messengerReducer, initialState);
  const message = state.message;
  const contact = contacts.find((c) => c.id === state.selectedId);
  return (
    <div>
      <ContactList
        contacts={contacts}
        selectedId={state.selectedId}
        dispatch={dispatch}
      />
      <Chat
        key={contact.id}
        message={message}
        contact={contact}
        dispatch={dispatch}
      />
    </div>
  );
}

const contacts = [
  {id: 0, name: 'Taylor', email: 'taylor@mail.com'},
  {id: 1, name: 'Alice', email: 'alice@mail.com'},
  {id: 2, name: 'Bob', email: 'bob@mail.com'},
];`},{file:"src/messengerReducer.js",lang:"js",code:`export const initialState = {
  selectedId: 0,
  message: 'Hello',
};

export function messengerReducer(state, action) {
  switch (action.type) {
    case 'changed_selection': {
      return {
        ...state,
        selectedId: action.contactId,
        message: '',
      };
    }
    case 'edited_message': {
      return {
        ...state,
        message: action.message,
      };
    }
    default: {
      throw Error('Unknown action: ' + action.type);
    }
  }
}`},{file:"src/ContactList.js",lang:"js",code:`export default function ContactList({contacts, selectedId, dispatch}) {
  return (
    <section className="contact-list">
      <ul>
        {contacts.map((contact) => (
          <li key={contact.id}>
            <button
              onClick={() => {
                dispatch({
                  type: 'changed_selection',
                  contactId: contact.id,
                });
              }}>
              {selectedId === contact.id ? <b>{contact.name}</b> : contact.name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}`},{file:"src/Chat.js",lang:"js",code:`import { useState } from 'react';

export default function Chat({contact, message, dispatch}) {
  return (
    <section className="chat">
      <textarea
        value={message}
        placeholder={'Chat to ' + contact.name}
        onChange={(e) => {
          dispatch({
            type: 'edited_message',
            message: e.target.value,
          });
        }}
      />
      <br />
      <button>Send to {contact.email}</button>
    </section>
  );
}`},{file:"styles.css",lang:"css",code:`.chat,
.contact-list {
  float: left;
  margin-bottom: 20px;
}
ul,
li {
  list-style: none;
  margin: 0;
  padding: 0;
}
li button {
  width: 100px;
  padding: 10px;
  margin-right: 10px;
}
textarea {
  height: 150px;
}`}]},{n:2,title:"Clear the input on sending a message",prompt:`<p>Currently, pressing "Send" doesn't do anything. Add an event handler to the "Send" button that will:</p><ol><li>Show an <code>alert</code> with the recipient's email and the message.</li><li>Clear the message input.</li></ol>`,hint:"",files:[{file:"src/App.js",lang:"js",code:`import { useReducer } from 'react';
import Chat from './Chat.js';
import ContactList from './ContactList.js';
import { initialState, messengerReducer } from './messengerReducer';

export default function Messenger() {
  const [state, dispatch] = useReducer(messengerReducer, initialState);
  const message = state.message;
  const contact = contacts.find((c) => c.id === state.selectedId);
  return (
    <div>
      <ContactList
        contacts={contacts}
        selectedId={state.selectedId}
        dispatch={dispatch}
      />
      <Chat
        key={contact.id}
        message={message}
        contact={contact}
        dispatch={dispatch}
      />
    </div>
  );
}

const contacts = [
  {id: 0, name: 'Taylor', email: 'taylor@mail.com'},
  {id: 1, name: 'Alice', email: 'alice@mail.com'},
  {id: 2, name: 'Bob', email: 'bob@mail.com'},
];`},{file:"src/messengerReducer.js",lang:"js",code:`export const initialState = {
  selectedId: 0,
  message: 'Hello',
};

export function messengerReducer(state, action) {
  switch (action.type) {
    case 'changed_selection': {
      return {
        ...state,
        selectedId: action.contactId,
        message: '',
      };
    }
    case 'edited_message': {
      return {
        ...state,
        message: action.message,
      };
    }
    default: {
      throw Error('Unknown action: ' + action.type);
    }
  }
}`},{file:"src/ContactList.js",lang:"js",code:`export default function ContactList({contacts, selectedId, dispatch}) {
  return (
    <section className="contact-list">
      <ul>
        {contacts.map((contact) => (
          <li key={contact.id}>
            <button
              onClick={() => {
                dispatch({
                  type: 'changed_selection',
                  contactId: contact.id,
                });
              }}>
              {selectedId === contact.id ? <b>{contact.name}</b> : contact.name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}`},{file:"src/Chat.js active",lang:"js",code:`import { useState } from 'react';

export default function Chat({contact, message, dispatch}) {
  return (
    <section className="chat">
      <textarea
        value={message}
        placeholder={'Chat to ' + contact.name}
        onChange={(e) => {
          dispatch({
            type: 'edited_message',
            message: e.target.value,
          });
        }}
      />
      <br />
      <button>Send to {contact.email}</button>
    </section>
  );
}`},{file:"styles.css",lang:"css",code:`.chat,
.contact-list {
  float: left;
  margin-bottom: 20px;
}
ul,
li {
  list-style: none;
  margin: 0;
  padding: 0;
}
li button {
  width: 100px;
  padding: 10px;
  margin-right: 10px;
}
textarea {
  height: 150px;
}`}],answer:`<p>There are a couple of ways you could do it in the "Send" button event handler. One approach is to show an alert and then dispatch an <code>edited_message</code> action with an empty <code>message</code>:</p><p>This works and clears the input when you hit "Send".</p><p>However, _from the user's perspective_, sending a message is a different action than editing the field. To reflect that, you could instead create a _new_ action called <code>sent_message</code>, and handle it separately in the reducer:</p><p>The resulting behavior is the same. But keep in mind that action types should ideally describe "what the user did" rather than "how you want the state to change". This makes it easier to later add more features.</p><p>With either solution, it's important that you <b>don't</b> place the <code>alert</code> inside a reducer. The reducer should be a pure function--it should only calculate the next state. It should not "do" anything, including displaying messages to the user. That should happen in the event handler. (To help catch mistakes like this, React will call your reducers multiple times in Strict Mode. This is why, if you put an alert in a reducer, it fires twice.)</p>`,answerFiles:[{file:"src/App.js",lang:"js",code:`import { useReducer } from 'react';
import Chat from './Chat.js';
import ContactList from './ContactList.js';
import { initialState, messengerReducer } from './messengerReducer';

export default function Messenger() {
  const [state, dispatch] = useReducer(messengerReducer, initialState);
  const message = state.message;
  const contact = contacts.find((c) => c.id === state.selectedId);
  return (
    <div>
      <ContactList
        contacts={contacts}
        selectedId={state.selectedId}
        dispatch={dispatch}
      />
      <Chat
        key={contact.id}
        message={message}
        contact={contact}
        dispatch={dispatch}
      />
    </div>
  );
}

const contacts = [
  {id: 0, name: 'Taylor', email: 'taylor@mail.com'},
  {id: 1, name: 'Alice', email: 'alice@mail.com'},
  {id: 2, name: 'Bob', email: 'bob@mail.com'},
];`},{file:"src/messengerReducer.js",lang:"js",code:`export const initialState = {
  selectedId: 0,
  message: 'Hello',
};

export function messengerReducer(state, action) {
  switch (action.type) {
    case 'changed_selection': {
      return {
        ...state,
        selectedId: action.contactId,
        message: '',
      };
    }
    case 'edited_message': {
      return {
        ...state,
        message: action.message,
      };
    }
    default: {
      throw Error('Unknown action: ' + action.type);
    }
  }
}`},{file:"src/ContactList.js",lang:"js",code:`export default function ContactList({contacts, selectedId, dispatch}) {
  return (
    <section className="contact-list">
      <ul>
        {contacts.map((contact) => (
          <li key={contact.id}>
            <button
              onClick={() => {
                dispatch({
                  type: 'changed_selection',
                  contactId: contact.id,
                });
              }}>
              {selectedId === contact.id ? <b>{contact.name}</b> : contact.name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}`},{file:"src/Chat.js active",lang:"js",code:`import { useState } from 'react';

export default function Chat({contact, message, dispatch}) {
  return (
    <section className="chat">
      <textarea
        value={message}
        placeholder={'Chat to ' + contact.name}
        onChange={(e) => {
          dispatch({
            type: 'edited_message',
            message: e.target.value,
          });
        }}
      />
      <br />
      <button
        onClick={() => {
          alert(\`Sending "\${message}" to \${contact.email}\`);
          dispatch({
            type: 'edited_message',
            message: '',
          });
        }}>
        Send to {contact.email}
      </button>
    </section>
  );
}`},{file:"styles.css",lang:"css",code:`.chat,
.contact-list {
  float: left;
  margin-bottom: 20px;
}
ul,
li {
  list-style: none;
  margin: 0;
  padding: 0;
}
li button {
  width: 100px;
  padding: 10px;
  margin-right: 10px;
}
textarea {
  height: 150px;
}`},{file:"src/App.js",lang:"js",code:`import { useReducer } from 'react';
import Chat from './Chat.js';
import ContactList from './ContactList.js';
import { initialState, messengerReducer } from './messengerReducer';

export default function Messenger() {
  const [state, dispatch] = useReducer(messengerReducer, initialState);
  const message = state.message;
  const contact = contacts.find((c) => c.id === state.selectedId);
  return (
    <div>
      <ContactList
        contacts={contacts}
        selectedId={state.selectedId}
        dispatch={dispatch}
      />
      <Chat
        key={contact.id}
        message={message}
        contact={contact}
        dispatch={dispatch}
      />
    </div>
  );
}

const contacts = [
  {id: 0, name: 'Taylor', email: 'taylor@mail.com'},
  {id: 1, name: 'Alice', email: 'alice@mail.com'},
  {id: 2, name: 'Bob', email: 'bob@mail.com'},
];`},{file:"src/messengerReducer.js active",lang:"js",code:`export const initialState = {
  selectedId: 0,
  message: 'Hello',
};

export function messengerReducer(state, action) {
  switch (action.type) {
    case 'changed_selection': {
      return {
        ...state,
        selectedId: action.contactId,
        message: '',
      };
    }
    case 'edited_message': {
      return {
        ...state,
        message: action.message,
      };
    }
    case 'sent_message': {
      return {
        ...state,
        message: '',
      };
    }
    default: {
      throw Error('Unknown action: ' + action.type);
    }
  }
}`},{file:"src/ContactList.js",lang:"js",code:`export default function ContactList({contacts, selectedId, dispatch}) {
  return (
    <section className="contact-list">
      <ul>
        {contacts.map((contact) => (
          <li key={contact.id}>
            <button
              onClick={() => {
                dispatch({
                  type: 'changed_selection',
                  contactId: contact.id,
                });
              }}>
              {selectedId === contact.id ? <b>{contact.name}</b> : contact.name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}`},{file:"src/Chat.js active",lang:"js",code:`import { useState } from 'react';

export default function Chat({contact, message, dispatch}) {
  return (
    <section className="chat">
      <textarea
        value={message}
        placeholder={'Chat to ' + contact.name}
        onChange={(e) => {
          dispatch({
            type: 'edited_message',
            message: e.target.value,
          });
        }}
      />
      <br />
      <button
        onClick={() => {
          alert(\`Sending "\${message}" to \${contact.email}\`);
          dispatch({
            type: 'sent_message',
          });
        }}>
        Send to {contact.email}
      </button>
    </section>
  );
}`},{file:"styles.css",lang:"css",code:`.chat,
.contact-list {
  float: left;
  margin-bottom: 20px;
}
ul,
li {
  list-style: none;
  margin: 0;
  padding: 0;
}
li button {
  width: 100px;
  padding: 10px;
  margin-right: 10px;
}
textarea {
  height: 150px;
}`}]},{n:3,title:"Restore input values when switching between tabs",prompt:`<p>In this example, switching between different recipients always clears the text input:</p><pre class="chpre" data-lang="js"><code>case 'changed_selection': {
  return {
    ...state,
    selectedId: action.contactId,
    message: '' // Clears the input
  };</code></pre><p>This is because you don't want to share a single message draft between several recipients. But it would be better if your app "remembered" a draft for each contact separately, restoring them when you switch contacts.</p><p>Your task is to change the way the state is structured so that you remember a separate message draft _per contact_. You would need to make a few changes to the reducer, the initial state, and the components.</p>`,hint:`<p>You can structure your state like this:</p><pre class="chpre" data-lang="js"><code>export const initialState = {
  selectedId: 0,
  messages: {
    0: 'Hello, Taylor', // Draft for contactId = 0
    1: 'Hello, Alice', // Draft for contactId = 1
  },
};</code></pre><p>The <code>[key]: value</code> <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Object_initializer#computed_property_names" target="_blank" rel="noopener noreferrer">computed property</a> syntax can help you update the <code>messages</code> object:</p><pre class="chpre" data-lang="js"><code>{
  ...state.messages,
  [id]: message
}</code></pre>`,files:[{file:"src/App.js",lang:"js",code:`import { useReducer } from 'react';
import Chat from './Chat.js';
import ContactList from './ContactList.js';
import { initialState, messengerReducer } from './messengerReducer';

export default function Messenger() {
  const [state, dispatch] = useReducer(messengerReducer, initialState);
  const message = state.message;
  const contact = contacts.find((c) => c.id === state.selectedId);
  return (
    <div>
      <ContactList
        contacts={contacts}
        selectedId={state.selectedId}
        dispatch={dispatch}
      />
      <Chat
        key={contact.id}
        message={message}
        contact={contact}
        dispatch={dispatch}
      />
    </div>
  );
}

const contacts = [
  {id: 0, name: 'Taylor', email: 'taylor@mail.com'},
  {id: 1, name: 'Alice', email: 'alice@mail.com'},
  {id: 2, name: 'Bob', email: 'bob@mail.com'},
];`},{file:"src/messengerReducer.js",lang:"js",code:`export const initialState = {
  selectedId: 0,
  message: 'Hello',
};

export function messengerReducer(state, action) {
  switch (action.type) {
    case 'changed_selection': {
      return {
        ...state,
        selectedId: action.contactId,
        message: '',
      };
    }
    case 'edited_message': {
      return {
        ...state,
        message: action.message,
      };
    }
    case 'sent_message': {
      return {
        ...state,
        message: '',
      };
    }
    default: {
      throw Error('Unknown action: ' + action.type);
    }
  }
}`},{file:"src/ContactList.js",lang:"js",code:`export default function ContactList({contacts, selectedId, dispatch}) {
  return (
    <section className="contact-list">
      <ul>
        {contacts.map((contact) => (
          <li key={contact.id}>
            <button
              onClick={() => {
                dispatch({
                  type: 'changed_selection',
                  contactId: contact.id,
                });
              }}>
              {selectedId === contact.id ? <b>{contact.name}</b> : contact.name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}`},{file:"src/Chat.js",lang:"js",code:`import { useState } from 'react';

export default function Chat({contact, message, dispatch}) {
  return (
    <section className="chat">
      <textarea
        value={message}
        placeholder={'Chat to ' + contact.name}
        onChange={(e) => {
          dispatch({
            type: 'edited_message',
            message: e.target.value,
          });
        }}
      />
      <br />
      <button
        onClick={() => {
          alert(\`Sending "\${message}" to \${contact.email}\`);
          dispatch({
            type: 'sent_message',
          });
        }}>
        Send to {contact.email}
      </button>
    </section>
  );
}`},{file:"styles.css",lang:"css",code:`.chat,
.contact-list {
  float: left;
  margin-bottom: 20px;
}
ul,
li {
  list-style: none;
  margin: 0;
  padding: 0;
}
li button {
  width: 100px;
  padding: 10px;
  margin-right: 10px;
}
textarea {
  height: 150px;
}`}],answer:`<p>You'll need to update the reducer to store and update a separate message draft per contact:</p><pre class="chpre" data-lang="js"><code>// When the input is edited
case 'edited_message': {
  return {
    // Keep other state like selection
    ...state,
    messages: {
      // Keep messages for other contacts
      ...state.messages,
      // But change the selected contact's message
      [state.selectedId]: action.message
    }
  };
}</code></pre><p>You would also update the <code>Messenger</code> component to read the message for the currently selected contact:</p><pre class="chpre" data-lang="js"><code>const message = state.messages[state.selectedId];</code></pre><p>Here is the complete solution:</p><p>Notably, you didn't need to change any of the event handlers to implement this different behavior. Without a reducer, you would have to change every event handler that updates the state.</p>`,answerFiles:[{file:"src/App.js",lang:"js",code:`import { useReducer } from 'react';
import Chat from './Chat.js';
import ContactList from './ContactList.js';
import { initialState, messengerReducer } from './messengerReducer';

export default function Messenger() {
  const [state, dispatch] = useReducer(messengerReducer, initialState);
  const message = state.messages[state.selectedId];
  const contact = contacts.find((c) => c.id === state.selectedId);
  return (
    <div>
      <ContactList
        contacts={contacts}
        selectedId={state.selectedId}
        dispatch={dispatch}
      />
      <Chat
        key={contact.id}
        message={message}
        contact={contact}
        dispatch={dispatch}
      />
    </div>
  );
}

const contacts = [
  {id: 0, name: 'Taylor', email: 'taylor@mail.com'},
  {id: 1, name: 'Alice', email: 'alice@mail.com'},
  {id: 2, name: 'Bob', email: 'bob@mail.com'},
];`},{file:"src/messengerReducer.js",lang:"js",code:`export const initialState = {
  selectedId: 0,
  messages: {
    0: 'Hello, Taylor',
    1: 'Hello, Alice',
    2: 'Hello, Bob',
  },
};

export function messengerReducer(state, action) {
  switch (action.type) {
    case 'changed_selection': {
      return {
        ...state,
        selectedId: action.contactId,
      };
    }
    case 'edited_message': {
      return {
        ...state,
        messages: {
          ...state.messages,
          [state.selectedId]: action.message,
        },
      };
    }
    case 'sent_message': {
      return {
        ...state,
        messages: {
          ...state.messages,
          [state.selectedId]: '',
        },
      };
    }
    default: {
      throw Error('Unknown action: ' + action.type);
    }
  }
}`},{file:"src/ContactList.js",lang:"js",code:`export default function ContactList({contacts, selectedId, dispatch}) {
  return (
    <section className="contact-list">
      <ul>
        {contacts.map((contact) => (
          <li key={contact.id}>
            <button
              onClick={() => {
                dispatch({
                  type: 'changed_selection',
                  contactId: contact.id,
                });
              }}>
              {selectedId === contact.id ? <b>{contact.name}</b> : contact.name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}`},{file:"src/Chat.js",lang:"js",code:`import { useState } from 'react';

export default function Chat({contact, message, dispatch}) {
  return (
    <section className="chat">
      <textarea
        value={message}
        placeholder={'Chat to ' + contact.name}
        onChange={(e) => {
          dispatch({
            type: 'edited_message',
            message: e.target.value,
          });
        }}
      />
      <br />
      <button
        onClick={() => {
          alert(\`Sending "\${message}" to \${contact.email}\`);
          dispatch({
            type: 'sent_message',
          });
        }}>
        Send to {contact.email}
      </button>
    </section>
  );
}`},{file:"styles.css",lang:"css",code:`.chat,
.contact-list {
  float: left;
  margin-bottom: 20px;
}
ul,
li {
  list-style: none;
  margin: 0;
  padding: 0;
}
li button {
  width: 100px;
  padding: 10px;
  margin-right: 10px;
}
textarea {
  height: 150px;
}`}]},{n:4,title:"Implement useReducer from scratch",prompt:"<p>In the earlier examples, you imported the <code>useReducer</code> Hook from React. This time, you will implement _the <code>useReducer</code> Hook itself!_ Here is a stub to get you started. It shouldn't take more than 10 lines of code.</p><p>To test your changes, try typing into the input or select a contact.</p>",hint:`<p>Here is a more detailed sketch of the implementation:</p><pre class="chpre" data-lang="js"><code>export function useReducer(reducer, initialState) {
  const [state, setState] = useState(initialState);

  function dispatch(action) {
    // ???
  }

  return [state, dispatch];
}</code></pre><p>Recall that a reducer function takes two arguments--the current state and the action object--and it returns the next state. What should your <code>dispatch</code> implementation do with it?</p>`,files:[{file:"src/App.js",lang:"js",code:`import { useReducer } from './MyReact.js';
import Chat from './Chat.js';
import ContactList from './ContactList.js';
import { initialState, messengerReducer } from './messengerReducer';

export default function Messenger() {
  const [state, dispatch] = useReducer(messengerReducer, initialState);
  const message = state.messages[state.selectedId];
  const contact = contacts.find((c) => c.id === state.selectedId);
  return (
    <div>
      <ContactList
        contacts={contacts}
        selectedId={state.selectedId}
        dispatch={dispatch}
      />
      <Chat
        key={contact.id}
        message={message}
        contact={contact}
        dispatch={dispatch}
      />
    </div>
  );
}

const contacts = [
  {id: 0, name: 'Taylor', email: 'taylor@mail.com'},
  {id: 1, name: 'Alice', email: 'alice@mail.com'},
  {id: 2, name: 'Bob', email: 'bob@mail.com'},
];`},{file:"src/messengerReducer.js",lang:"js",code:`export const initialState = {
  selectedId: 0,
  messages: {
    0: 'Hello, Taylor',
    1: 'Hello, Alice',
    2: 'Hello, Bob',
  },
};

export function messengerReducer(state, action) {
  switch (action.type) {
    case 'changed_selection': {
      return {
        ...state,
        selectedId: action.contactId,
      };
    }
    case 'edited_message': {
      return {
        ...state,
        messages: {
          ...state.messages,
          [state.selectedId]: action.message,
        },
      };
    }
    case 'sent_message': {
      return {
        ...state,
        messages: {
          ...state.messages,
          [state.selectedId]: '',
        },
      };
    }
    default: {
      throw Error('Unknown action: ' + action.type);
    }
  }
}`},{file:"src/MyReact.js active",lang:"js",code:`import { useState } from 'react';

export function useReducer(reducer, initialState) {
  const [state, setState] = useState(initialState);

  // ???

  return [state, dispatch];
}`},{file:"src/ContactList.js hidden",lang:"js",code:`export default function ContactList({contacts, selectedId, dispatch}) {
  return (
    <section className="contact-list">
      <ul>
        {contacts.map((contact) => (
          <li key={contact.id}>
            <button
              onClick={() => {
                dispatch({
                  type: 'changed_selection',
                  contactId: contact.id,
                });
              }}>
              {selectedId === contact.id ? <b>{contact.name}</b> : contact.name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}`},{file:"src/Chat.js hidden",lang:"js",code:`import { useState } from 'react';

export default function Chat({contact, message, dispatch}) {
  return (
    <section className="chat">
      <textarea
        value={message}
        placeholder={'Chat to ' + contact.name}
        onChange={(e) => {
          dispatch({
            type: 'edited_message',
            message: e.target.value,
          });
        }}
      />
      <br />
      <button
        onClick={() => {
          alert(\`Sending "\${message}" to \${contact.email}\`);
          dispatch({
            type: 'sent_message',
          });
        }}>
        Send to {contact.email}
      </button>
    </section>
  );
}`},{file:"styles.css",lang:"css",code:`.chat,
.contact-list {
  float: left;
  margin-bottom: 20px;
}
ul,
li {
  list-style: none;
  margin: 0;
  padding: 0;
}
li button {
  width: 100px;
  padding: 10px;
  margin-right: 10px;
}
textarea {
  height: 150px;
}`}],answer:`<p>Dispatching an action calls a reducer with the current state and the action, and stores the result as the next state. This is what it looks like in code:</p><p>Though it doesn't matter in most cases, a slightly more accurate implementation looks like this:</p><pre class="chpre" data-lang="js"><code>function dispatch(action) {
  setState((s) =&gt; reducer(s, action));
}</code></pre><p>This is because the dispatched actions are queued until the next render, <a href="/learn/queueing-a-series-of-state-updates" target="_blank" rel="noopener noreferrer">similar to the updater functions.</a></p>`,answerFiles:[{file:"src/App.js",lang:"js",code:`import { useReducer } from './MyReact.js';
import Chat from './Chat.js';
import ContactList from './ContactList.js';
import { initialState, messengerReducer } from './messengerReducer';

export default function Messenger() {
  const [state, dispatch] = useReducer(messengerReducer, initialState);
  const message = state.messages[state.selectedId];
  const contact = contacts.find((c) => c.id === state.selectedId);
  return (
    <div>
      <ContactList
        contacts={contacts}
        selectedId={state.selectedId}
        dispatch={dispatch}
      />
      <Chat
        key={contact.id}
        message={message}
        contact={contact}
        dispatch={dispatch}
      />
    </div>
  );
}

const contacts = [
  {id: 0, name: 'Taylor', email: 'taylor@mail.com'},
  {id: 1, name: 'Alice', email: 'alice@mail.com'},
  {id: 2, name: 'Bob', email: 'bob@mail.com'},
];`},{file:"src/messengerReducer.js",lang:"js",code:`export const initialState = {
  selectedId: 0,
  messages: {
    0: 'Hello, Taylor',
    1: 'Hello, Alice',
    2: 'Hello, Bob',
  },
};

export function messengerReducer(state, action) {
  switch (action.type) {
    case 'changed_selection': {
      return {
        ...state,
        selectedId: action.contactId,
      };
    }
    case 'edited_message': {
      return {
        ...state,
        messages: {
          ...state.messages,
          [state.selectedId]: action.message,
        },
      };
    }
    case 'sent_message': {
      return {
        ...state,
        messages: {
          ...state.messages,
          [state.selectedId]: '',
        },
      };
    }
    default: {
      throw Error('Unknown action: ' + action.type);
    }
  }
}`},{file:"src/MyReact.js active",lang:"js",code:`import { useState } from 'react';

export function useReducer(reducer, initialState) {
  const [state, setState] = useState(initialState);

  function dispatch(action) {
    const nextState = reducer(state, action);
    setState(nextState);
  }

  return [state, dispatch];
}`},{file:"src/ContactList.js hidden",lang:"js",code:`export default function ContactList({contacts, selectedId, dispatch}) {
  return (
    <section className="contact-list">
      <ul>
        {contacts.map((contact) => (
          <li key={contact.id}>
            <button
              onClick={() => {
                dispatch({
                  type: 'changed_selection',
                  contactId: contact.id,
                });
              }}>
              {selectedId === contact.id ? <b>{contact.name}</b> : contact.name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}`},{file:"src/Chat.js hidden",lang:"js",code:`import { useState } from 'react';

export default function Chat({contact, message, dispatch}) {
  return (
    <section className="chat">
      <textarea
        value={message}
        placeholder={'Chat to ' + contact.name}
        onChange={(e) => {
          dispatch({
            type: 'edited_message',
            message: e.target.value,
          });
        }}
      />
      <br />
      <button
        onClick={() => {
          alert(\`Sending "\${message}" to \${contact.email}\`);
          dispatch({
            type: 'sent_message',
          });
        }}>
        Send to {contact.email}
      </button>
    </section>
  );
}`},{file:"styles.css",lang:"css",code:`.chat,
.contact-list {
  float: left;
  margin-bottom: 20px;
}
ul,
li {
  list-style: none;
  margin: 0;
  padding: 0;
}
li button {
  width: 100px;
  padding: 10px;
  margin-right: 10px;
}
textarea {
  height: 150px;
}`}]}]},"passing-data-deeply-with-context":{title:"Passing Data Deeply with Context",chapter:"Managing State",part:"LEARN REACT",url:"https://react.dev/learn/passing-data-deeply-with-context",challenges:[{n:1,title:"Replace prop drilling with context",prompt:"<p>In this example, toggling the checkbox changes the <code>imageSize</code> prop passed to each <code>&lt;PlaceImage&gt;</code>. The checkbox state is held in the top-level <code>App</code> component, but each <code>&lt;PlaceImage&gt;</code> needs to be aware of it.</p><p>Currently, <code>App</code> passes <code>imageSize</code> to <code>List</code>, which passes it to each <code>Place</code>, which passes it to the <code>PlaceImage</code>. Remove the <code>imageSize</code> prop, and instead pass it from the <code>App</code> component directly to <code>PlaceImage</code>.</p><p>You can declare context in <code>Context.js</code>.</p>",hint:"",files:[{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import { places } from './data.js';
import { getImageUrl } from './utils.js';

export default function App() {
  const [isLarge, setIsLarge] = useState(false);
  const imageSize = isLarge ? 150 : 100;
  return (
    <>
      <label>
        <input
          type="checkbox"
          checked={isLarge}
          onChange={e => {
            setIsLarge(e.target.checked);
          }}
        />
        Use large images
      </label>
      <hr />
      <List imageSize={imageSize} />
    </>
  )
}

function List({ imageSize }) {
  const listItems = places.map(place =>
    <li key={place.id}>
      <Place
        place={place}
        imageSize={imageSize}
      />
    </li>
  );
  return <ul>{listItems}</ul>;
}

function Place({ place, imageSize }) {
  return (
    <>
      <PlaceImage
        place={place}
        imageSize={imageSize}
      />
      <p>
        <b>{place.name}</b>
        {': ' + place.description}
      </p>
    </>
  );
}

function PlaceImage({ place, imageSize }) {
  return (
    <img
      src={getImageUrl(place)}
      alt={place.name}
      width={imageSize}
      height={imageSize}
    />
  );
}`},{file:"src/Context.js",lang:"js",code:""},{file:"src/data.js",lang:"js",code:`export const places = [{
  id: 0,
  name: 'Bo-Kaap in Cape Town, South Africa',
  description: 'The tradition of choosing bright colors for houses began in the late 20th century.',
  imageId: 'K9HVAGH'
}, {
  id: 1,
  name: 'Rainbow Village in Taichung, Taiwan',
  description: 'To save the houses from demolition, Huang Yung-Fu, a local resident, painted all 1,200 of them in 1924.',
  imageId: '9EAYZrt'
}, {
  id: 2,
  name: 'Macromural de Pachuca, Mexico',
  description: 'One of the largest murals in the world covering homes in a hillside neighborhood.',
  imageId: 'DgXHVwu'
}, {
  id: 3,
  name: 'Selarón Staircase in Rio de Janeiro, Brazil',
  description: 'This landmark was created by Jorge Selarón, a Chilean-born artist, as a "tribute to the Brazilian people."',
  imageId: 'aeO3rpI'
}, {
  id: 4,
  name: 'Burano, Italy',
  description: 'The houses are painted following a specific color system dating back to 16th century.',
  imageId: 'kxsph5C'
}, {
  id: 5,
  name: 'Chefchaouen, Marocco',
  description: 'There are a few theories on why the houses are painted blue, including that the color repels mosquitos or that it symbolizes sky and heaven.',
  imageId: 'rTqKo46'
}, {
  id: 6,
  name: 'Gamcheon Culture Village in Busan, South Korea',
  description: 'In 2009, the village was converted into a cultural hub by painting the houses and featuring exhibitions and art installations.',
  imageId: 'ZfQOOzf'
}];`},{file:"src/utils.js",lang:"js",code:`export function getImageUrl(place) {
  return (
    'https://react.dev/images/docs/scientists/' +
    place.imageId +
    'l.jpg'
  );
}`},{file:"styles.css",lang:"css",code:`ul { list-style-type: none; padding: 0px 10px; }
li {
  margin-bottom: 10px;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 20px;
  align-items: center;
}`}],answer:"<p>Remove <code>imageSize</code> prop from all the components.</p><p>Create and export <code>ImageSizeContext</code> from <code>Context.js</code>. Then wrap the List into <code>&lt;ImageSizeContext value={imageSize}&gt;</code> to pass the value down, and <code>useContext(ImageSizeContext)</code> to read it in the <code>PlaceImage</code>:</p><p>Note how components in the middle don't need to pass <code>imageSize</code> anymore.</p>",answerFiles:[{file:"src/App.js",lang:"js",code:`import { useState, useContext } from 'react';
import { places } from './data.js';
import { getImageUrl } from './utils.js';
import { ImageSizeContext } from './Context.js';

export default function App() {
  const [isLarge, setIsLarge] = useState(false);
  const imageSize = isLarge ? 150 : 100;
  return (
    <ImageSizeContext
      value={imageSize}
    >
      <label>
        <input
          type="checkbox"
          checked={isLarge}
          onChange={e => {
            setIsLarge(e.target.checked);
          }}
        />
        Use large images
      </label>
      <hr />
      <List />
    </ImageSizeContext>
  )
}

function List() {
  const listItems = places.map(place =>
    <li key={place.id}>
      <Place place={place} />
    </li>
  );
  return <ul>{listItems}</ul>;
}

function Place({ place }) {
  return (
    <>
      <PlaceImage place={place} />
      <p>
        <b>{place.name}</b>
        {': ' + place.description}
      </p>
    </>
  );
}

function PlaceImage({ place }) {
  const imageSize = useContext(ImageSizeContext);
  return (
    <img
      src={getImageUrl(place)}
      alt={place.name}
      width={imageSize}
      height={imageSize}
    />
  );
}`},{file:"src/Context.js",lang:"js",code:`import { createContext } from 'react';

export const ImageSizeContext = createContext(500);`},{file:"src/data.js",lang:"js",code:`export const places = [{
  id: 0,
  name: 'Bo-Kaap in Cape Town, South Africa',
  description: 'The tradition of choosing bright colors for houses began in the late 20th century.',
  imageId: 'K9HVAGH'
}, {
  id: 1,
  name: 'Rainbow Village in Taichung, Taiwan',
  description: 'To save the houses from demolition, Huang Yung-Fu, a local resident, painted all 1,200 of them in 1924.',
  imageId: '9EAYZrt'
}, {
  id: 2,
  name: 'Macromural de Pachuca, Mexico',
  description: 'One of the largest murals in the world covering homes in a hillside neighborhood.',
  imageId: 'DgXHVwu'
}, {
  id: 3,
  name: 'Selarón Staircase in Rio de Janeiro, Brazil',
  description: 'This landmark was created by Jorge Selarón, a Chilean-born artist, as a "tribute to the Brazilian people".',
  imageId: 'aeO3rpI'
}, {
  id: 4,
  name: 'Burano, Italy',
  description: 'The houses are painted following a specific color system dating back to 16th century.',
  imageId: 'kxsph5C'
}, {
  id: 5,
  name: 'Chefchaouen, Marocco',
  description: 'There are a few theories on why the houses are painted blue, including that the color repels mosquitos or that it symbolizes sky and heaven.',
  imageId: 'rTqKo46'
}, {
  id: 6,
  name: 'Gamcheon Culture Village in Busan, South Korea',
  description: 'In 2009, the village was converted into a cultural hub by painting the houses and featuring exhibitions and art installations.',
  imageId: 'ZfQOOzf'
}];`},{file:"src/utils.js",lang:"js",code:`export function getImageUrl(place) {
  return (
    'https://react.dev/images/docs/scientists/' +
    place.imageId +
    'l.jpg'
  );
}`},{file:"styles.css",lang:"css",code:`ul { list-style-type: none; padding: 0px 10px; }
li {
  margin-bottom: 10px;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 20px;
  align-items: center;
}`}]}]},"scaling-up-with-reducer-and-context":{title:"Scaling Up with Reducer and Context",chapter:"Managing State",part:"LEARN REACT",url:"https://react.dev/learn/scaling-up-with-reducer-and-context",challenges:[]},"escape-hatches":{title:"Escape Hatches",chapter:"Escape Hatches",part:"LEARN REACT",url:"https://react.dev/learn/escape-hatches",challenges:[]},"referencing-values-with-refs":{title:"Referencing Values with Refs",chapter:"Escape Hatches",part:"LEARN REACT",url:"https://react.dev/learn/referencing-values-with-refs",challenges:[{n:1,title:"Fix a broken chat input",prompt:`<p>Type a message and click "Send". You will notice there is a three second delay before you see the "Sent!" alert. During this delay, you can see an "Undo" button. Click it. This "Undo" button is supposed to stop the "Sent!" message from appearing. It does this by calling <a href="https://developer.mozilla.org/en-US/docs/Web/API/clearTimeout" target="_blank" rel="noopener noreferrer"><code>clearTimeout</code></a> for the timeout ID saved during <code>handleSend</code>. However, even after "Undo" is clicked, the "Sent!" message still appears. Find why it doesn't work, and fix it.</p>`,hint:`<p>Regular variables like <code>let timeoutID</code> don't "survive" between re-renders because every render runs your component (and initializes its variables) from scratch. Should you keep the timeout ID somewhere else?</p>`,files:[{file:"{expectedErrors: {'react-compiler': [10]}}",lang:"js",code:`import { useState } from 'react';

export default function Chat() {
  const [text, setText] = useState('');
  const [isSending, setIsSending] = useState(false);
  let timeoutID = null;

  function handleSend() {
    setIsSending(true);
    timeoutID = setTimeout(() => {
      alert('Sent!');
      setIsSending(false);
    }, 3000);
  }

  function handleUndo() {
    setIsSending(false);
    clearTimeout(timeoutID);
  }

  return (
    <>
      <input
        disabled={isSending}
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <button
        disabled={isSending}
        onClick={handleSend}>
        {isSending ? 'Sending...' : 'Send'}
      </button>
      {isSending &&
        <button onClick={handleUndo}>
          Undo
        </button>
      }
    </>
  );
}`}],answer:`<p>Whenever your component re-renders (such as when you set state), all local variables get initialized from scratch. This is why you can't save the timeout ID in a local variable like <code>timeoutID</code> and then expect another event handler to "see" it in the future. Instead, store it in a ref, which React will preserve between renders.</p>`,answerFiles:[{file:"App.js",lang:"js",code:`import { useState, useRef } from 'react';

export default function Chat() {
  const [text, setText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const timeoutRef = useRef(null);

  function handleSend() {
    setIsSending(true);
    timeoutRef.current = setTimeout(() => {
      alert('Sent!');
      setIsSending(false);
    }, 3000);
  }

  function handleUndo() {
    setIsSending(false);
    clearTimeout(timeoutRef.current);
  }

  return (
    <>
      <input
        disabled={isSending}
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <button
        disabled={isSending}
        onClick={handleSend}>
        {isSending ? 'Sending...' : 'Send'}
      </button>
      {isSending &&
        <button onClick={handleUndo}>
          Undo
        </button>
      }
    </>
  );
}`}]},{n:2,title:"Fix a component failing to re-render",prompt:'<p>This button is supposed to toggle between showing "On" and "Off". However, it always shows "Off". What is wrong with this code? Fix it.</p>',hint:"",files:[{file:"{expectedErrors: {'react-compiler': [10]}}",lang:"js",code:`import { useRef } from 'react';

export default function Toggle() {
  const isOnRef = useRef(false);

  return (
    <button onClick={() => {
      isOnRef.current = !isOnRef.current;
    }}>
      {isOnRef.current ? 'On' : 'Off'}
    </button>
  );
}`}],answer:"<p>In this example, the current value of a ref is used to calculate the rendering output: <code>{isOnRef.current ? 'On' : 'Off'}</code>. This is a sign that this information should not be in a ref, and should have instead been put in state. To fix it, remove the ref and use state instead:</p>",answerFiles:[{file:"App.js",lang:"js",code:`import { useState } from 'react';

export default function Toggle() {
  const [isOn, setIsOn] = useState(false);

  return (
    <button onClick={() => {
      setIsOn(!isOn);
    }}>
      {isOn ? 'On' : 'Off'}
    </button>
  );
}`}]},{n:3,title:"Fix debouncing",prompt:`<p>In this example, all button click handlers are <a href="https://kettanaito.com/blog/debounce-vs-throttle" target="_blank" rel="noopener noreferrer">"debounced".</a> To see what this means, press one of the buttons. Notice how the message appears a second later. If you press the button while waiting for the message, the timer will reset. So if you keep clicking the same button fast many times, the message won't appear until a second <i>after</i> you stop clicking. Debouncing lets you delay some action until the user "stops doing things".</p><p>This example works, but not quite as intended. The buttons are not independent. To see the problem, click one of the buttons, and then immediately click another button. You'd expect that after a delay, you would see both button's messages. But only the last button's message shows up. The first button's message gets lost.</p><p>Why are the buttons interfering with each other? Find and fix the issue.</p>`,hint:"<p>The last timeout ID variable is shared between all <code>DebouncedButton</code> components. This is why clicking one button resets another button's timeout. Can you store a separate timeout ID for each button?</p>",files:[{file:"App.js",lang:"js",code:`let timeoutID;

function DebouncedButton({ onClick, children }) {
  return (
    <button onClick={() => {
      clearTimeout(timeoutID);
      timeoutID = setTimeout(() => {
        onClick();
      }, 1000);
    }}>
      {children}
    </button>
  );
}

export default function Dashboard() {
  return (
    <>
      <DebouncedButton
        onClick={() => alert('Spaceship launched!')}
      >
        Launch the spaceship
      </DebouncedButton>
      <DebouncedButton
        onClick={() => alert('Soup boiled!')}
      >
        Boil the soup
      </DebouncedButton>
      <DebouncedButton
        onClick={() => alert('Lullaby sung!')}
      >
        Sing a lullaby
      </DebouncedButton>
    </>
  )
}`},{file:"styles.css",lang:"css",code:"button { display: block; margin: 10px; }"}],answer:"<p>A variable like <code>timeoutID</code> is shared between all components. This is why clicking on the second button resets the first button's pending timeout. To fix this, you can keep timeout in a ref. Each button will get its own ref, so they won't conflict with each other. Notice how clicking two buttons fast will show both messages.</p>",answerFiles:[{file:"App.js",lang:"js",code:`import { useRef } from 'react';

function DebouncedButton({ onClick, children }) {
  const timeoutRef = useRef(null);
  return (
    <button onClick={() => {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        onClick();
      }, 1000);
    }}>
      {children}
    </button>
  );
}

export default function Dashboard() {
  return (
    <>
      <DebouncedButton
        onClick={() => alert('Spaceship launched!')}
      >
        Launch the spaceship
      </DebouncedButton>
      <DebouncedButton
        onClick={() => alert('Soup boiled!')}
      >
        Boil the soup
      </DebouncedButton>
      <DebouncedButton
        onClick={() => alert('Lullaby sung!')}
      >
        Sing a lullaby
      </DebouncedButton>
    </>
  )
}`},{file:"styles.css",lang:"css",code:"button { display: block; margin: 10px; }"}]},{n:4,title:"Read the latest state",prompt:'<p>In this example, after you press "Send", there is a small delay before the message is shown. Type "hello", press Send, and then quickly edit the input again. Despite your edits, the alert would still show "hello" (which was the value of state <a href="/learn/state-as-a-snapshot#state-over-time" target="_blank" rel="noopener noreferrer">at the time</a> the button was clicked).</p><p>Usually, this behavior is what you want in an app. However, there may be occasional cases where you want some asynchronous code to read the <i>latest</i> version of some state. Can you think of a way to make the alert show the <i>current</i> input text rather than what it was at the time of the click?</p>',hint:"",files:[{file:"App.js",lang:"js",code:`import { useState, useRef } from 'react';

export default function Chat() {
  const [text, setText] = useState('');

  function handleSend() {
    setTimeout(() => {
      alert('Sending: ' + text);
    }, 3000);
  }

  return (
    <>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <button
        onClick={handleSend}>
        Send
      </button>
    </>
  );
}`}],answer:`<p>State works <a href="/learn/state-as-a-snapshot" target="_blank" rel="noopener noreferrer">like a snapshot</a>, so you can't read the latest state from an asynchronous operation like a timeout. However, you can keep the latest input text in a ref. A ref is mutable, so you can read the <code>current</code> property at any time. Since the current text is also used for rendering, in this example, you will need <i>both</i> a state variable (for rendering), <i>and</i> a ref (to read it in the timeout). You will need to update the current ref value manually.</p>`,answerFiles:[{file:"App.js",lang:"js",code:`import { useState, useRef } from 'react';

export default function Chat() {
  const [text, setText] = useState('');
  const textRef = useRef(text);

  function handleChange(e) {
    setText(e.target.value);
    textRef.current = e.target.value;
  }

  function handleSend() {
    setTimeout(() => {
      alert('Sending: ' + textRef.current);
    }, 3000);
  }

  return (
    <>
      <input
        value={text}
        onChange={handleChange}
      />
      <button
        onClick={handleSend}>
        Send
      </button>
    </>
  );
}`}]}]},"manipulating-the-dom-with-refs":{title:"Manipulating the DOM with Refs",chapter:"Escape Hatches",part:"LEARN REACT",url:"https://react.dev/learn/manipulating-the-dom-with-refs",challenges:[{n:1,title:"Play and pause the video",prompt:'<p>In this example, the button toggles a state variable to switch between a playing and a paused state. However, in order to actually play or pause the video, toggling state is not enough. You also need to call <a href="https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/play" target="_blank" rel="noopener noreferrer"><code>play()</code></a> and <a href="https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/pause" target="_blank" rel="noopener noreferrer"><code>pause()</code></a> on the DOM element for the <code>&lt;video&gt;</code>. Add a ref to it, and make the button work.</p><p>For an extra challenge, keep the "Play" button in sync with whether the video is playing even if the user right-clicks the video and plays it using the built-in browser media controls. You might want to listen to <code>onPlay</code> and <code>onPause</code> on the video to do that.</p>',hint:"",files:[{file:"App.js",lang:"js",code:`import { useState, useRef } from 'react';

export default function VideoPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);

  function handleClick() {
    const nextIsPlaying = !isPlaying;
    setIsPlaying(nextIsPlaying);
  }

  return (
    <>
      <button onClick={handleClick}>
        {isPlaying ? 'Pause' : 'Play'}
      </button>
      <video width="250">
        <source
          src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
          type="video/mp4"
        />
      </video>
    </>
  )
}`},{file:"styles.css",lang:"css",code:"button { display: block; margin-bottom: 20px; }"}],answer:"<p>Declare a ref and put it on the <code>&lt;video&gt;</code> element. Then call <code>ref.current.play()</code> and <code>ref.current.pause()</code> in the event handler depending on the next state.</p><p>In order to handle the built-in browser controls, you can add <code>onPlay</code> and <code>onPause</code> handlers to the <code>&lt;video&gt;</code> element and call <code>setIsPlaying</code> from them. This way, if the user plays the video using the browser controls, the state will adjust accordingly.</p>",answerFiles:[{file:"App.js",lang:"js",code:`import { useState, useRef } from 'react';

export default function VideoPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const ref = useRef(null);

  function handleClick() {
    const nextIsPlaying = !isPlaying;
    setIsPlaying(nextIsPlaying);

    if (nextIsPlaying) {
      ref.current.play();
    } else {
      ref.current.pause();
    }
  }

  return (
    <>
      <button onClick={handleClick}>
        {isPlaying ? 'Pause' : 'Play'}
      </button>
      <video
        width="250"
        ref={ref}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source
          src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
          type="video/mp4"
        />
      </video>
    </>
  )
}`},{file:"styles.css",lang:"css",code:"button { display: block; margin-bottom: 20px; }"}]},{n:2,title:"Focus the search field",prompt:'<p>Make it so that clicking the "Search" button puts focus into the field.</p>',hint:"",files:[{file:"App.js",lang:"js",code:`export default function Page() {
  return (
    <>
      <nav>
        <button>Search</button>
      </nav>
      <input
        placeholder="Looking for something?"
      />
    </>
  );
}`},{file:"styles.css",lang:"css",code:"button { display: block; margin-bottom: 10px; }"}],answer:"<p>Add a ref to the input, and call <code>focus()</code> on the DOM node to focus it:</p>",answerFiles:[{file:"App.js",lang:"js",code:`import { useRef } from 'react';

export default function Page() {
  const inputRef = useRef(null);
  return (
    <>
      <nav>
        <button onClick={() => {
          inputRef.current.focus();
        }}>
          Search
        </button>
      </nav>
      <input
        ref={inputRef}
        placeholder="Looking for something?"
      />
    </>
  );
}`},{file:"styles.css",lang:"css",code:"button { display: block; margin-bottom: 10px; }"}]},{n:3,title:"Scrolling an image carousel",prompt:`<p>This image carousel has a "Next" button that switches the active image. Make the gallery scroll horizontally to the active image on click. You will want to call <a href="https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView" target="_blank" rel="noopener noreferrer"><code>scrollIntoView()</code></a> on the DOM node of the active image:</p><pre class="chpre" data-lang="js"><code>node.scrollIntoView({
  behavior: 'smooth',
  block: 'nearest',
  inline: 'center'
});</code></pre>`,hint:"<p>You don't need to have a ref to every image for this exercise. It should be enough to have a ref to the currently active image, or to the list itself. Use <code>flushSync</code> to ensure the DOM is updated <i>before</i> you scroll.</p>",files:[{file:"App.js",lang:"js",code:`import { useState } from 'react';

export default function CatFriends() {
  const [index, setIndex] = useState(0);
  return (
    <>
      <nav>
        <button onClick={() => {
          if (index < catList.length - 1) {
            setIndex(index + 1);
          } else {
            setIndex(0);
          }
        }}>
          Next
        </button>
      </nav>
      <div>
        <ul>
          {catList.map((cat, i) => (
            <li key={cat.id}>
              <img
                className={
                  index === i ?
                    'active' :
                    ''
                }
                src={cat.imageUrl}
                alt={'Cat #' + cat.id}
              />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

const catCount = 10;
const catList = new Array(catCount);
for (let i = 0; i < catCount; i++) {
  const bucket = Math.floor(Math.random() * catCount) % 2;
  let imageUrl = '';
  switch (bucket) {
    case 0: {
      imageUrl = "https://placecats.com/neo/250/200";
      break;
    }
    case 1: {
      imageUrl = "https://placecats.com/millie/250/200";
      break;
    }
    case 2:
    default: {
      imageUrl = "https://placecats.com/bella/250/200";
      break;
    }
  }
  catList[i] = {
    id: i,
    imageUrl,
  };
}
`},{file:"styles.css",lang:"css",code:`div {
  width: 100%;
  overflow: hidden;
}

nav {
  text-align: center;
}

button {
  margin: .25rem;
}

ul,
li {
  list-style: none;
  white-space: nowrap;
}

li {
  display: inline;
  padding: 0.5rem;
}

img {
  padding: 10px;
  margin: -10px;
  transition: background 0.2s linear;
}

.active {
  background: rgba(0, 100, 150, 0.4);
}`}],answer:'<p>You can declare a <code>selectedRef</code>, and then pass it conditionally only to the current image:</p><pre class="chpre" data-lang="js"><code>&lt;li ref={index === i ? selectedRef : null}&gt;</code></pre><p>When <code>index === i</code>, meaning that the image is the selected one, the <code>&lt;li&gt;</code> will receive the <code>selectedRef</code>. React will make sure that <code>selectedRef.current</code> always points at the correct DOM node.</p><p>Note that the <code>flushSync</code> call is necessary to force React to update the DOM before the scroll. Otherwise, <code>selectedRef.current</code> would always point at the previously selected item.</p>',answerFiles:[{file:"App.js",lang:"js",code:`import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';

export default function CatFriends() {
  const selectedRef = useRef(null);
  const [index, setIndex] = useState(0);

  return (
    <>
      <nav>
        <button onClick={() => {
          flushSync(() => {
            if (index < catList.length - 1) {
              setIndex(index + 1);
            } else {
              setIndex(0);
            }
          });
          selectedRef.current.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'center'
          });
        }}>
          Next
        </button>
      </nav>
      <div>
        <ul>
          {catList.map((cat, i) => (
            <li
              key={cat.id}
              ref={index === i ?
                selectedRef :
                null
              }
            >
              <img
                className={
                  index === i ?
                    'active'
                    : ''
                }
                src={cat.imageUrl}
                alt={'Cat #' + cat.id}
              />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

const catCount = 10;
const catList = new Array(catCount);
for (let i = 0; i < catCount; i++) {
  const bucket = Math.floor(Math.random() * catCount) % 2;
  let imageUrl = '';
  switch (bucket) {
    case 0: {
      imageUrl = "https://placecats.com/neo/250/200";
      break;
    }
    case 1: {
      imageUrl = "https://placecats.com/millie/250/200";
      break;
    }
    case 2:
    default: {
      imageUrl = "https://placecats.com/bella/250/200";
      break;
    }
  }
  catList[i] = {
    id: i,
    imageUrl,
  };
}
`},{file:"styles.css",lang:"css",code:`div {
  width: 100%;
  overflow: hidden;
}

nav {
  text-align: center;
}

button {
  margin: .25rem;
}

ul,
li {
  list-style: none;
  white-space: nowrap;
}

li {
  display: inline;
  padding: 0.5rem;
}

img {
  padding: 10px;
  margin: -10px;
  transition: background 0.2s linear;
}

.active {
  background: rgba(0, 100, 150, 0.4);
}`}]},{n:4,title:"Focus the search field with separate components",prompt:`<p>Make it so that clicking the "Search" button puts focus into the field. Note that each component is defined in a separate file and shouldn't be moved out of it. How do you connect them together?</p>`,hint:"<p>You'll need to pass <code>ref</code> as a prop to opt into exposing a DOM node from your own component like <code>SearchInput</code>.</p>",files:[{file:"src/App.js",lang:"js",code:`import SearchButton from './SearchButton.js';
import SearchInput from './SearchInput.js';

export default function Page() {
  return (
    <>
      <nav>
        <SearchButton />
      </nav>
      <SearchInput />
    </>
  );
}`},{file:"src/SearchButton.js",lang:"js",code:`export default function SearchButton() {
  return (
    <button>
      Search
    </button>
  );
}`},{file:"src/SearchInput.js",lang:"js",code:`export default function SearchInput() {
  return (
    <input
      placeholder="Looking for something?"
    />
  );
}`},{file:"styles.css",lang:"css",code:"button { display: block; margin-bottom: 10px; }"}],answer:"<p>You'll need to add an <code>onClick</code> prop to the <code>SearchButton</code>, and make the <code>SearchButton</code> pass it down to the browser <code>&lt;button&gt;</code>. You'll also pass a ref down to <code>&lt;SearchInput&gt;</code>, which will forward it to the real <code>&lt;input&gt;</code> and populate it. Finally, in the click handler, you'll call <code>focus</code> on the DOM node stored inside that ref.</p>",answerFiles:[{file:"src/App.js",lang:"js",code:`import { useRef } from 'react';
import SearchButton from './SearchButton.js';
import SearchInput from './SearchInput.js';

export default function Page() {
  const inputRef = useRef(null);
  return (
    <>
      <nav>
        <SearchButton onClick={() => {
          inputRef.current.focus();
        }} />
      </nav>
      <SearchInput ref={inputRef} />
    </>
  );
}`},{file:"src/SearchButton.js",lang:"js",code:`export default function SearchButton({ onClick }) {
  return (
    <button onClick={onClick}>
      Search
    </button>
  );
}`},{file:"src/SearchInput.js",lang:"js",code:`export default function SearchInput({ ref }) {
  return (
    <input
      ref={ref}
      placeholder="Looking for something?"
    />
  );
}`},{file:"styles.css",lang:"css",code:"button { display: block; margin-bottom: 10px; }"}]}]},"synchronizing-with-effects":{title:"Synchronizing with Effects",chapter:"Escape Hatches",part:"LEARN REACT",url:"https://react.dev/learn/synchronizing-with-effects",challenges:[{n:1,title:"Focus a field on mount",prompt:`<p>In this example, the form renders a <code>&lt;MyInput /&gt;</code> component.</p><p>Use the input's <a href="https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/focus" target="_blank" rel="noopener noreferrer"><code>focus()</code></a> method to make <code>MyInput</code> automatically focus when it appears on the screen. There is already a commented out implementation, but it doesn't quite work. Figure out why it doesn't work, and fix it. (If you're familiar with the <code>autoFocus</code> attribute, pretend that it does not exist: we are reimplementing the same functionality from scratch.)</p><p>To verify that your solution works, press "Show form" and verify that the input receives focus (becomes highlighted and the cursor is placed inside). Press "Hide form" and "Show form" again. Verify the input is highlighted again.</p><p><code>MyInput</code> should only focus _on mount_ rather than after every render. To verify that the behavior is right, press "Show form" and then repeatedly press the "Make it uppercase" checkbox. Clicking the checkbox should _not_ focus the input above it.</p>`,hint:"",files:[{file:"src/MyInput.js active",lang:"js",code:`import { useEffect, useRef } from 'react';

export default function MyInput({ value, onChange }) {
  const ref = useRef(null);

  // TODO: This doesn't quite work. Fix it.
  // ref.current.focus()

  return (
    <input
      ref={ref}
      value={value}
      onChange={onChange}
    />
  );
}`},{file:"src/App.js hidden",lang:"js",code:`import { useState } from 'react';
import MyInput from './MyInput.js';

export default function Form() {
  const [show, setShow] = useState(false);
  const [name, setName] = useState('Taylor');
  const [upper, setUpper] = useState(false);
  return (
    <>
      <button onClick={() => setShow(s => !s)}>{show ? 'Hide' : 'Show'} form</button>
      <br />
      <hr />
      {show && (
        <>
          <label>
            Enter your name:
            <MyInput
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </label>
          <label>
            <input
              type="checkbox"
              checked={upper}
              onChange={e => setUpper(e.target.checked)}
            />
            Make it uppercase
          </label>
          <p>Hello, <b>{upper ? name.toUpperCase() : name}</b></p>
        </>
      )}
    </>
  );
}`},{file:"styles.css",lang:"css",code:`label {
  display: block;
  margin-top: 20px;
  margin-bottom: 20px;
}

body {
  min-height: 150px;
}`}],answer:"<p>Calling <code>ref.current.focus()</code> during render is wrong because it is a <i>side effect</i>. Side effects should either be placed inside an event handler or be declared with <code>useEffect</code>. In this case, the side effect is _caused_ by the component appearing rather than by any specific interaction, so it makes sense to put it in an Effect.</p><p>To fix the mistake, wrap the <code>ref.current.focus()</code> call into an Effect declaration. Then, to ensure that this Effect runs only on mount rather than after every render, add the empty <code>[]</code> dependencies to it.</p>",answerFiles:[{file:"src/MyInput.js active",lang:"js",code:`import { useEffect, useRef } from 'react';

export default function MyInput({ value, onChange }) {
  const ref = useRef(null);

  useEffect(() => {
    ref.current.focus();
  }, []);

  return (
    <input
      ref={ref}
      value={value}
      onChange={onChange}
    />
  );
}`},{file:"src/App.js hidden",lang:"js",code:`import { useState } from 'react';
import MyInput from './MyInput.js';

export default function Form() {
  const [show, setShow] = useState(false);
  const [name, setName] = useState('Taylor');
  const [upper, setUpper] = useState(false);
  return (
    <>
      <button onClick={() => setShow(s => !s)}>{show ? 'Hide' : 'Show'} form</button>
      <br />
      <hr />
      {show && (
        <>
          <label>
            Enter your name:
            <MyInput
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </label>
          <label>
            <input
              type="checkbox"
              checked={upper}
              onChange={e => setUpper(e.target.checked)}
            />
            Make it uppercase
          </label>
          <p>Hello, <b>{upper ? name.toUpperCase() : name}</b></p>
        </>
      )}
    </>
  );
}`},{file:"styles.css",lang:"css",code:`label {
  display: block;
  margin-top: 20px;
  margin-bottom: 20px;
}

body {
  min-height: 150px;
}`}]},{n:2,title:"Focus a field conditionally",prompt:`<p>This form renders two <code>&lt;MyInput /&gt;</code> components.</p><p>Press "Show form" and notice that the second field automatically gets focused. This is because both of the <code>&lt;MyInput /&gt;</code> components try to focus the field inside. When you call <code>focus()</code> for two input fields in a row, the last one always "wins".</p><p>Let's say you want to focus the first field. The first <code>MyInput</code> component now receives a boolean <code>shouldFocus</code> prop set to <code>true</code>. Change the logic so that <code>focus()</code> is only called if the <code>shouldFocus</code> prop received by <code>MyInput</code> is <code>true</code>.</p><p>To verify your solution, press "Show form" and "Hide form" repeatedly. When the form appears, only the <i>first</i> input should get focused. This is because the parent component renders the first input with <code>shouldFocus={true}</code> and the second input with <code>shouldFocus={false}</code>. Also check that both inputs still work and you can type into both of them.</p>`,hint:"<p>You can't declare an Effect conditionally, but your Effect can include conditional logic.</p>",files:[{file:"src/MyInput.js active",lang:"js",code:`import { useEffect, useRef } from 'react';

export default function MyInput({ shouldFocus, value, onChange }) {
  const ref = useRef(null);

  // TODO: call focus() only if shouldFocus is true.
  useEffect(() => {
    ref.current.focus();
  }, []);

  return (
    <input
      ref={ref}
      value={value}
      onChange={onChange}
    />
  );
}`},{file:"src/App.js hidden",lang:"js",code:`import { useState } from 'react';
import MyInput from './MyInput.js';

export default function Form() {
  const [show, setShow] = useState(false);
  const [firstName, setFirstName] = useState('Taylor');
  const [lastName, setLastName] = useState('Swift');
  const [upper, setUpper] = useState(false);
  const name = firstName + ' ' + lastName;
  return (
    <>
      <button onClick={() => setShow(s => !s)}>{show ? 'Hide' : 'Show'} form</button>
      <br />
      <hr />
      {show && (
        <>
          <label>
            Enter your first name:
            <MyInput
              value={firstName}
              onChange={e => setFirstName(e.target.value)}
              shouldFocus={true}
            />
          </label>
          <label>
            Enter your last name:
            <MyInput
              value={lastName}
              onChange={e => setLastName(e.target.value)}
              shouldFocus={false}
            />
          </label>
          <p>Hello, <b>{upper ? name.toUpperCase() : name}</b></p>
        </>
      )}
    </>
  );
}`},{file:"styles.css",lang:"css",code:`label {
  display: block;
  margin-top: 20px;
  margin-bottom: 20px;
}

body {
  min-height: 150px;
}`}],answer:"<p>Put the conditional logic inside the Effect. You will need to specify <code>shouldFocus</code> as a dependency because you are using it inside the Effect. (This means that if some input's <code>shouldFocus</code> changes from <code>false</code> to <code>true</code>, it will focus after mount.)</p>",answerFiles:[{file:"src/MyInput.js active",lang:"js",code:`import { useEffect, useRef } from 'react';

export default function MyInput({ shouldFocus, value, onChange }) {
  const ref = useRef(null);

  useEffect(() => {
    if (shouldFocus) {
      ref.current.focus();
    }
  }, [shouldFocus]);

  return (
    <input
      ref={ref}
      value={value}
      onChange={onChange}
    />
  );
}`},{file:"src/App.js hidden",lang:"js",code:`import { useState } from 'react';
import MyInput from './MyInput.js';

export default function Form() {
  const [show, setShow] = useState(false);
  const [firstName, setFirstName] = useState('Taylor');
  const [lastName, setLastName] = useState('Swift');
  const [upper, setUpper] = useState(false);
  const name = firstName + ' ' + lastName;
  return (
    <>
      <button onClick={() => setShow(s => !s)}>{show ? 'Hide' : 'Show'} form</button>
      <br />
      <hr />
      {show && (
        <>
          <label>
            Enter your first name:
            <MyInput
              value={firstName}
              onChange={e => setFirstName(e.target.value)}
              shouldFocus={true}
            />
          </label>
          <label>
            Enter your last name:
            <MyInput
              value={lastName}
              onChange={e => setLastName(e.target.value)}
              shouldFocus={false}
            />
          </label>
          <p>Hello, <b>{upper ? name.toUpperCase() : name}</b></p>
        </>
      )}
    </>
  );
}`},{file:"styles.css",lang:"css",code:`label {
  display: block;
  margin-top: 20px;
  margin-bottom: 20px;
}

body {
  min-height: 150px;
}`}]},{n:3,title:"Fix an interval that fires twice",prompt:'<p>This <code>Counter</code> component displays a counter that should increment every second. On mount, it calls <a href="https://developer.mozilla.org/en-US/docs/Web/API/setInterval" target="_blank" rel="noopener noreferrer"><code>setInterval</code>.</a> This causes <code>onTick</code> to run every second. The <code>onTick</code> function increments the counter.</p><p>However, instead of incrementing once per second, it increments twice. Why is that? Find the cause of the bug and fix it.</p>',hint:'<p>Keep in mind that <code>setInterval</code> returns an interval ID, which you can pass to <a href="https://developer.mozilla.org/en-US/docs/Web/API/clearInterval" target="_blank" rel="noopener noreferrer"><code>clearInterval</code></a> to stop the interval.</p>',files:[{file:"src/Counter.js active",lang:"js",code:`import { useState, useEffect } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    function onTick() {
      setCount(c => c + 1);
    }

    setInterval(onTick, 1000);
  }, []);

  return <h1>{count}</h1>;
}`},{file:"src/App.js hidden",lang:"js",code:`import { useState } from 'react';
import Counter from './Counter.js';

export default function Form() {
  const [show, setShow] = useState(false);
  return (
    <>
      <button onClick={() => setShow(s => !s)}>{show ? 'Hide' : 'Show'} counter</button>
      <br />
      <hr />
      {show && <Counter />}
    </>
  );
}`},{file:"styles.css",lang:"css",code:`label {
  display: block;
  margin-top: 20px;
  margin-bottom: 20px;
}

body {
  min-height: 150px;
}`}],answer:`<p>When <a href="/reference/react/StrictMode" target="_blank" rel="noopener noreferrer">Strict Mode</a> is on (like in the sandboxes on this site), React remounts each component once in development. This causes the interval to be set up twice, and this is why each second the counter increments twice.</p><p>However, React's behavior is not the <i>cause</i> of the bug: the bug already exists in the code. React's behavior makes the bug more noticeable. The real cause is that this Effect starts a process but doesn't provide a way to clean it up.</p><p>To fix this code, save the interval ID returned by <code>setInterval</code>, and implement a cleanup function with <a href="https://developer.mozilla.org/en-US/docs/Web/API/clearInterval" target="_blank" rel="noopener noreferrer"><code>clearInterval</code></a>:</p><p>In development, React will still remount your component once to verify that you've implemented cleanup well. So there will be a <code>setInterval</code> call, immediately followed by <code>clearInterval</code>, and <code>setInterval</code> again. In production, there will be only one <code>setInterval</code> call. The user-visible behavior in both cases is the same: the counter increments once per second.</p>`,answerFiles:[{file:"src/Counter.js active",lang:"js",code:`import { useState, useEffect } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    function onTick() {
      setCount(c => c + 1);
    }

    const intervalId = setInterval(onTick, 1000);
    return () => clearInterval(intervalId);
  }, []);

  return <h1>{count}</h1>;
}`},{file:"src/App.js hidden",lang:"js",code:`import { useState } from 'react';
import Counter from './Counter.js';

export default function App() {
  const [show, setShow] = useState(false);
  return (
    <>
      <button onClick={() => setShow(s => !s)}>{show ? 'Hide' : 'Show'} counter</button>
      <br />
      <hr />
      {show && <Counter />}
    </>
  );
}`},{file:"styles.css",lang:"css",code:`label {
  display: block;
  margin-top: 20px;
  margin-bottom: 20px;
}

body {
  min-height: 150px;
}`}]},{n:4,title:"Fix fetching inside an Effect",prompt:`<p>This component shows the biography for the selected person. It loads the biography by calling an asynchronous function <code>fetchBio(person)</code> on mount and whenever <code>person</code> changes. That asynchronous function returns a <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener noreferrer">Promise</a> which eventually resolves to a string. When fetching is done, it calls <code>setBio</code> to display that string under the select box.</p><p>There is a bug in this code. Start by selecting "Alice". Then select "Bob" and then immediately after that select "Taylor". If you do this fast enough, you will notice that bug: Taylor is selected, but the paragraph below says "This is Bob's bio."</p><p>Why does this happen? Fix the bug inside this Effect.</p>`,hint:"<p>If an Effect fetches something asynchronously, it usually needs cleanup.</p>",files:[{file:"{expectedErrors: {'react-compiler': [9]}} src/App.js",lang:"js",code:`import { useState, useEffect } from 'react';
import { fetchBio } from './api.js';

export default function Page() {
  const [person, setPerson] = useState('Alice');
  const [bio, setBio] = useState(null);

  useEffect(() => {
    setBio(null);
    fetchBio(person).then(result => {
      setBio(result);
    });
  }, [person]);

  return (
    <>
      <select value={person} onChange={e => {
        setPerson(e.target.value);
      }}>
        <option value="Alice">Alice</option>
        <option value="Bob">Bob</option>
        <option value="Taylor">Taylor</option>
      </select>
      <hr />
      <p><i>{bio ?? 'Loading...'}</i></p>
    </>
  );
}`},{file:"src/api.js hidden",lang:"js",code:`export async function fetchBio(person) {
  const delay = person === 'Bob' ? 2000 : 200;
  return new Promise(resolve => {
    setTimeout(() => {
      resolve('This is ' + person + '’s bio.');
    }, delay);
  })
}
`}],answer:`<p>To trigger the bug, things need to happen in this order:</p><ul><li>Selecting <code>'Bob'</code> triggers <code>fetchBio('Bob')</code></li><li>Selecting <code>'Taylor'</code> triggers <code>fetchBio('Taylor')</code></li><li><b>Fetching <code>'Taylor'</code> completes <i>before</i> fetching <code>'Bob'</code></b></li><li>The Effect from the <code>'Taylor'</code> render calls <code>setBio('This is Taylor’s bio')</code></li><li>Fetching <code>'Bob'</code> completes</li><li>The Effect from the <code>'Bob'</code> render calls <code>setBio('This is Bob’s bio')</code></li></ul><p>This is why you see Bob's bio even though Taylor is selected. Bugs like this are called <a href="https://en.wikipedia.org/wiki/Race_condition" target="_blank" rel="noopener noreferrer">race conditions</a> because two asynchronous operations are "racing" with each other, and they might arrive in an unexpected order.</p><p>To fix this race condition, add a cleanup function:</p><p>Each render's Effect has its own <code>ignore</code> variable. Initially, the <code>ignore</code> variable is set to <code>false</code>. However, if an Effect gets cleaned up (such as when you select a different person), its <code>ignore</code> variable becomes <code>true</code>. So now it doesn't matter in which order the requests complete. Only the last person's Effect will have <code>ignore</code> set to <code>false</code>, so it will call <code>setBio(result)</code>. Past Effects have been cleaned up, so the <code>if (!ignore)</code> check will prevent them from calling <code>setBio</code>:</p><ul><li>Selecting <code>'Bob'</code> triggers <code>fetchBio('Bob')</code></li><li>Selecting <code>'Taylor'</code> triggers <code>fetchBio('Taylor')</code> <b>and cleans up the previous (Bob's) Effect</b></li><li>Fetching <code>'Taylor'</code> completes <i>before</i> fetching <code>'Bob'</code></li><li>The Effect from the <code>'Taylor'</code> render calls <code>setBio('This is Taylor’s bio')</code></li><li>Fetching <code>'Bob'</code> completes</li><li>The Effect from the <code>'Bob'</code> render <b>does not do anything because its <code>ignore</code> flag was set to <code>true</code></b></li></ul><p>In addition to ignoring the result of an outdated API call, you can also use <a href="https://developer.mozilla.org/en-US/docs/Web/API/AbortController" target="_blank" rel="noopener noreferrer"><code>AbortController</code></a> to cancel the requests that are no longer needed. However, by itself this is not enough to protect against race conditions. More asynchronous steps could be chained after the fetch, so using an explicit flag like <code>ignore</code> is the most reliable way to fix this type of problem.</p>`,answerFiles:[{file:"{expectedErrors: {'react-compiler': [9]}} src/App.js",lang:"js",code:`import { useState, useEffect } from 'react';
import { fetchBio } from './api.js';

export default function Page() {
  const [person, setPerson] = useState('Alice');
  const [bio, setBio] = useState(null);
  useEffect(() => {
    let ignore = false;
    setBio(null);
    fetchBio(person).then(result => {
      if (!ignore) {
        setBio(result);
      }
    });
    return () => {
      ignore = true;
    }
  }, [person]);

  return (
    <>
      <select value={person} onChange={e => {
        setPerson(e.target.value);
      }}>
        <option value="Alice">Alice</option>
        <option value="Bob">Bob</option>
        <option value="Taylor">Taylor</option>
      </select>
      <hr />
      <p><i>{bio ?? 'Loading...'}</i></p>
    </>
  );
}`},{file:"src/api.js hidden",lang:"js",code:`export async function fetchBio(person) {
  const delay = person === 'Bob' ? 2000 : 200;
  return new Promise(resolve => {
    setTimeout(() => {
      resolve('This is ' + person + '’s bio.');
    }, delay);
  })
}
`}]}]},"you-might-not-need-an-effect":{title:"You Might Not Need an Effect",chapter:"Escape Hatches",part:"LEARN REACT",url:"https://react.dev/learn/you-might-not-need-an-effect",challenges:[{n:1,title:"Transform data without Effects",prompt:'<p>The <code>TodoList</code> below displays a list of todos. When the "Show only active todos" checkbox is ticked, completed todos are not displayed in the list. Regardless of which todos are visible, the footer displays the count of todos that are not yet completed.</p><p>Simplify this component by removing all the unnecessary state and Effects.</p>',hint:"<p>If you can calculate something during rendering, you don't need state or an Effect that updates it.</p>",files:[{file:"{expectedErrors: {'react-compiler': [12, 16, 20]}}",lang:"js",code:`import { useState, useEffect } from 'react';
import { initialTodos, createTodo } from './todos.js';

export default function TodoList() {
  const [todos, setTodos] = useState(initialTodos);
  const [showActive, setShowActive] = useState(false);
  const [activeTodos, setActiveTodos] = useState([]);
  const [visibleTodos, setVisibleTodos] = useState([]);
  const [footer, setFooter] = useState(null);

  useEffect(() => {
    setActiveTodos(todos.filter(todo => !todo.completed));
  }, [todos]);

  useEffect(() => {
    setVisibleTodos(showActive ? activeTodos : todos);
  }, [showActive, todos, activeTodos]);

  useEffect(() => {
    setFooter(
      <footer>
        {activeTodos.length} todos left
      </footer>
    );
  }, [activeTodos]);

  return (
    <>
      <label>
        <input
          type="checkbox"
          checked={showActive}
          onChange={e => setShowActive(e.target.checked)}
        />
        Show only active todos
      </label>
      <NewTodo onAdd={newTodo => setTodos([...todos, newTodo])} />
      <ul>
        {visibleTodos.map(todo => (
          <li key={todo.id}>
            {todo.completed ? <s>{todo.text}</s> : todo.text}
          </li>
        ))}
      </ul>
      {footer}
    </>
  );
}

function NewTodo({ onAdd }) {
  const [text, setText] = useState('');

  function handleAddClick() {
    setText('');
    onAdd(createTodo(text));
  }

  return (
    <>
      <input value={text} onChange={e => setText(e.target.value)} />
      <button onClick={handleAddClick}>
        Add
      </button>
    </>
  );
}`},{file:"src/todos.js",lang:"js",code:`let nextId = 0;

export function createTodo(text, completed = false) {
  return {
    id: nextId++,
    text,
    completed
  };
}

export const initialTodos = [
  createTodo('Get apples', true),
  createTodo('Get oranges', true),
  createTodo('Get carrots'),
];`},{file:"styles.css",lang:"css",code:`label { display: block; }
input { margin-top: 10px; }`}],answer:'<p>There are only two essential pieces of state in this example: the list of <code>todos</code> and the <code>showActive</code> state variable which represents whether the checkbox is ticked. All of the other state variables are <a href="/learn/choosing-the-state-structure#avoid-redundant-state" target="_blank" rel="noopener noreferrer">redundant</a> and can be calculated during rendering instead. This includes the <code>footer</code> which you can move directly into the surrounding JSX.</p><p>Your result should end up looking like this:</p>',answerFiles:[{file:"App.js",lang:"js",code:`import { useState } from 'react';
import { initialTodos, createTodo } from './todos.js';

export default function TodoList() {
  const [todos, setTodos] = useState(initialTodos);
  const [showActive, setShowActive] = useState(false);
  const activeTodos = todos.filter(todo => !todo.completed);
  const visibleTodos = showActive ? activeTodos : todos;

  return (
    <>
      <label>
        <input
          type="checkbox"
          checked={showActive}
          onChange={e => setShowActive(e.target.checked)}
        />
        Show only active todos
      </label>
      <NewTodo onAdd={newTodo => setTodos([...todos, newTodo])} />
      <ul>
        {visibleTodos.map(todo => (
          <li key={todo.id}>
            {todo.completed ? <s>{todo.text}</s> : todo.text}
          </li>
        ))}
      </ul>
      <footer>
        {activeTodos.length} todos left
      </footer>
    </>
  );
}

function NewTodo({ onAdd }) {
  const [text, setText] = useState('');

  function handleAddClick() {
    setText('');
    onAdd(createTodo(text));
  }

  return (
    <>
      <input value={text} onChange={e => setText(e.target.value)} />
      <button onClick={handleAddClick}>
        Add
      </button>
    </>
  );
}`},{file:"src/todos.js",lang:"js",code:`let nextId = 0;

export function createTodo(text, completed = false) {
  return {
    id: nextId++,
    text,
    completed
  };
}

export const initialTodos = [
  createTodo('Get apples', true),
  createTodo('Get oranges', true),
  createTodo('Get carrots'),
];`},{file:"styles.css",lang:"css",code:`label { display: block; }
input { margin-top: 10px; }`}]},{n:2,title:"Cache a calculation without Effects",prompt:`<p>In this example, filtering the todos was extracted into a separate function called <code>getVisibleTodos()</code>. This function contains a <code>console.log()</code> call inside of it which helps you notice when it's being called. Toggle "Show only active todos" and notice that it causes <code>getVisibleTodos()</code> to re-run. This is expected because visible todos change when you toggle which ones to display.</p><p>Your task is to remove the Effect that recomputes the <code>visibleTodos</code> list in the <code>TodoList</code> component. However, you need to make sure that <code>getVisibleTodos()</code> does <i>not</i> re-run (and so does not print any logs) when you type into the input.</p>`,hint:"<p>One solution is to add a <code>useMemo</code> call to cache the visible todos. There is also another, less obvious solution.</p>",files:[{file:"{expectedErrors: {'react-compiler': [11]}}",lang:"js",code:`import { useState, useEffect } from 'react';
import { initialTodos, createTodo, getVisibleTodos } from './todos.js';

export default function TodoList() {
  const [todos, setTodos] = useState(initialTodos);
  const [showActive, setShowActive] = useState(false);
  const [text, setText] = useState('');
  const [visibleTodos, setVisibleTodos] = useState([]);

  useEffect(() => {
    setVisibleTodos(getVisibleTodos(todos, showActive));
  }, [todos, showActive]);

  function handleAddClick() {
    setText('');
    setTodos([...todos, createTodo(text)]);
  }

  return (
    <>
      <label>
        <input
          type="checkbox"
          checked={showActive}
          onChange={e => setShowActive(e.target.checked)}
        />
        Show only active todos
      </label>
      <input value={text} onChange={e => setText(e.target.value)} />
      <button onClick={handleAddClick}>
        Add
      </button>
      <ul>
        {visibleTodos.map(todo => (
          <li key={todo.id}>
            {todo.completed ? <s>{todo.text}</s> : todo.text}
          </li>
        ))}
      </ul>
    </>
  );
}`},{file:"src/todos.js",lang:"js",code:`let nextId = 0;
let calls = 0;

export function getVisibleTodos(todos, showActive) {
  console.log(\`getVisibleTodos() was called \${++calls} times\`);
  const activeTodos = todos.filter(todo => !todo.completed);
  const visibleTodos = showActive ? activeTodos : todos;
  return visibleTodos;
}

export function createTodo(text, completed = false) {
  return {
    id: nextId++,
    text,
    completed
  };
}

export const initialTodos = [
  createTodo('Get apples', true),
  createTodo('Get oranges', true),
  createTodo('Get carrots'),
];`},{file:"styles.css",lang:"css",code:`label { display: block; }
input { margin-top: 10px; }`}],answer:"<p>Remove the state variable and the Effect, and instead add a <code>useMemo</code> call to cache the result of calling <code>getVisibleTodos()</code>:</p><p>With this change, <code>getVisibleTodos()</code> will be called only if <code>todos</code> or <code>showActive</code> change. Typing into the input only changes the <code>text</code> state variable, so it does not trigger a call to <code>getVisibleTodos()</code>.</p><p>There is also another solution which does not need <code>useMemo</code>. Since the <code>text</code> state variable can't possibly affect the list of todos, you can extract the <code>NewTodo</code> form into a separate component, and move the <code>text</code> state variable inside of it:</p><p>This approach satisfies the requirements too. When you type into the input, only the <code>text</code> state variable updates. Since the <code>text</code> state variable is in the child <code>NewTodo</code> component, the parent <code>TodoList</code> component won't get re-rendered. This is why <code>getVisibleTodos()</code> doesn't get called when you type. (It would still be called if the <code>TodoList</code> re-renders for another reason.)</p>",answerFiles:[{file:"App.js",lang:"js",code:`import { useState, useMemo } from 'react';
import { initialTodos, createTodo, getVisibleTodos } from './todos.js';

export default function TodoList() {
  const [todos, setTodos] = useState(initialTodos);
  const [showActive, setShowActive] = useState(false);
  const [text, setText] = useState('');
  const visibleTodos = useMemo(
    () => getVisibleTodos(todos, showActive),
    [todos, showActive]
  );

  function handleAddClick() {
    setText('');
    setTodos([...todos, createTodo(text)]);
  }

  return (
    <>
      <label>
        <input
          type="checkbox"
          checked={showActive}
          onChange={e => setShowActive(e.target.checked)}
        />
        Show only active todos
      </label>
      <input value={text} onChange={e => setText(e.target.value)} />
      <button onClick={handleAddClick}>
        Add
      </button>
      <ul>
        {visibleTodos.map(todo => (
          <li key={todo.id}>
            {todo.completed ? <s>{todo.text}</s> : todo.text}
          </li>
        ))}
      </ul>
    </>
  );
}`},{file:"src/todos.js",lang:"js",code:`let nextId = 0;
let calls = 0;

export function getVisibleTodos(todos, showActive) {
  console.log(\`getVisibleTodos() was called \${++calls} times\`);
  const activeTodos = todos.filter(todo => !todo.completed);
  const visibleTodos = showActive ? activeTodos : todos;
  return visibleTodos;
}

export function createTodo(text, completed = false) {
  return {
    id: nextId++,
    text,
    completed
  };
}

export const initialTodos = [
  createTodo('Get apples', true),
  createTodo('Get oranges', true),
  createTodo('Get carrots'),
];`},{file:"styles.css",lang:"css",code:`label { display: block; }
input { margin-top: 10px; }`},{file:"App.js",lang:"js",code:`import { useState, useMemo } from 'react';
import { initialTodos, createTodo, getVisibleTodos } from './todos.js';

export default function TodoList() {
  const [todos, setTodos] = useState(initialTodos);
  const [showActive, setShowActive] = useState(false);
  const visibleTodos = getVisibleTodos(todos, showActive);

  return (
    <>
      <label>
        <input
          type="checkbox"
          checked={showActive}
          onChange={e => setShowActive(e.target.checked)}
        />
        Show only active todos
      </label>
      <NewTodo onAdd={newTodo => setTodos([...todos, newTodo])} />
      <ul>
        {visibleTodos.map(todo => (
          <li key={todo.id}>
            {todo.completed ? <s>{todo.text}</s> : todo.text}
          </li>
        ))}
      </ul>
    </>
  );
}

function NewTodo({ onAdd }) {
  const [text, setText] = useState('');

  function handleAddClick() {
    setText('');
    onAdd(createTodo(text));
  }

  return (
    <>
      <input value={text} onChange={e => setText(e.target.value)} />
      <button onClick={handleAddClick}>
        Add
      </button>
    </>
  );
}`},{file:"src/todos.js",lang:"js",code:`let nextId = 0;
let calls = 0;

export function getVisibleTodos(todos, showActive) {
  console.log(\`getVisibleTodos() was called \${++calls} times\`);
  const activeTodos = todos.filter(todo => !todo.completed);
  const visibleTodos = showActive ? activeTodos : todos;
  return visibleTodos;
}

export function createTodo(text, completed = false) {
  return {
    id: nextId++,
    text,
    completed
  };
}

export const initialTodos = [
  createTodo('Get apples', true),
  createTodo('Get oranges', true),
  createTodo('Get carrots'),
];`},{file:"styles.css",lang:"css",code:`label { display: block; }
input { margin-top: 10px; }`}]},{n:3,title:"Reset state without Effects",prompt:"<p>This <code>EditContact</code> component receives a contact object shaped like <code>{ id, name, email }</code> as the <code>savedContact</code> prop. Try editing the name and email input fields. When you press Save, the contact's button above the form updates to the edited name. When you press Reset, any pending changes in the form are discarded. Play around with this UI to get a feel for it.</p><p>When you select a contact with the buttons at the top, the form resets to reflect that contact's details. This is done with an Effect inside <code>EditContact.js</code>. Remove this Effect. Find another way to reset the form when <code>savedContact.id</code> changes.</p>",hint:"<p>It would be nice if there was a way to tell React that when <code>savedContact.id</code> is different, the <code>EditContact</code> form is conceptually a _different contact's form_ and should not preserve state. Do you recall any such way?</p>",files:[{file:"src/App.js hidden",lang:"js",code:`import { useState } from 'react';
import ContactList from './ContactList.js';
import EditContact from './EditContact.js';

export default function ContactManager() {
  const [
    contacts,
    setContacts
  ] = useState(initialContacts);
  const [
    selectedId,
    setSelectedId
  ] = useState(0);
  const selectedContact = contacts.find(c =>
    c.id === selectedId
  );

  function handleSave(updatedData) {
    const nextContacts = contacts.map(c => {
      if (c.id === updatedData.id) {
        return updatedData;
      } else {
        return c;
      }
    });
    setContacts(nextContacts);
  }

  return (
    <div>
      <ContactList
        contacts={contacts}
        selectedId={selectedId}
        onSelect={id => setSelectedId(id)}
      />
      <hr />
      <EditContact
        savedContact={selectedContact}
        onSave={handleSave}
      />
    </div>
  )
}

const initialContacts = [
  { id: 0, name: 'Taylor', email: 'taylor@mail.com' },
  { id: 1, name: 'Alice', email: 'alice@mail.com' },
  { id: 2, name: 'Bob', email: 'bob@mail.com' }
];`},{file:"src/ContactList.js hidden",lang:"js",code:`export default function ContactList({
  contacts,
  selectedId,
  onSelect
}) {
  return (
    <section>
      <ul>
        {contacts.map(contact =>
          <li key={contact.id}>
            <button onClick={() => {
              onSelect(contact.id);
            }}>
              {contact.id === selectedId ?
                <b>{contact.name}</b> :
                contact.name
              }
            </button>
          </li>
        )}
      </ul>
    </section>
  );
}`},{file:"{expectedErrors: {'react-compiler': [8, 9]}} src/EditContact.js active",lang:"js",code:`import { useState, useEffect } from 'react';

export default function EditContact({ savedContact, onSave }) {
  const [name, setName] = useState(savedContact.name);
  const [email, setEmail] = useState(savedContact.email);

  useEffect(() => {
    setName(savedContact.name);
    setEmail(savedContact.email);
  }, [savedContact]);

  return (
    <section>
      <label>
        Name:{' '}
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
        />
      </label>
      <label>
        Email:{' '}
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
      </label>
      <button onClick={() => {
        const updatedData = {
          id: savedContact.id,
          name: name,
          email: email
        };
        onSave(updatedData);
      }}>
        Save
      </button>
      <button onClick={() => {
        setName(savedContact.name);
        setEmail(savedContact.email);
      }}>
        Reset
      </button>
    </section>
  );
}`},{file:"styles.css",lang:"css",code:`ul, li {
  list-style: none;
  margin: 0;
  padding: 0;
}
li { display: inline-block; }
li button {
  padding: 10px;
}
label {
  display: block;
  margin: 10px 0;
}
button {
  margin-right: 10px;
  margin-bottom: 10px;
}`}],answer:"<p>Split the <code>EditContact</code> component in two. Move all the form state into the inner <code>EditForm</code> component. Export the outer <code>EditContact</code> component, and make it pass <code>savedContact.id</code> as the <code>key</code> to the inner <code>EditForm</code> component. As a result, the inner <code>EditForm</code> component resets all of the form state and recreates the DOM whenever you select a different contact.</p>",answerFiles:[{file:"src/App.js hidden",lang:"js",code:`import { useState } from 'react';
import ContactList from './ContactList.js';
import EditContact from './EditContact.js';

export default function ContactManager() {
  const [
    contacts,
    setContacts
  ] = useState(initialContacts);
  const [
    selectedId,
    setSelectedId
  ] = useState(0);
  const selectedContact = contacts.find(c =>
    c.id === selectedId
  );

  function handleSave(updatedData) {
    const nextContacts = contacts.map(c => {
      if (c.id === updatedData.id) {
        return updatedData;
      } else {
        return c;
      }
    });
    setContacts(nextContacts);
  }

  return (
    <div>
      <ContactList
        contacts={contacts}
        selectedId={selectedId}
        onSelect={id => setSelectedId(id)}
      />
      <hr />
      <EditContact
        savedContact={selectedContact}
        onSave={handleSave}
      />
    </div>
  )
}

const initialContacts = [
  { id: 0, name: 'Taylor', email: 'taylor@mail.com' },
  { id: 1, name: 'Alice', email: 'alice@mail.com' },
  { id: 2, name: 'Bob', email: 'bob@mail.com' }
];`},{file:"src/ContactList.js hidden",lang:"js",code:`export default function ContactList({
  contacts,
  selectedId,
  onSelect
}) {
  return (
    <section>
      <ul>
        {contacts.map(contact =>
          <li key={contact.id}>
            <button onClick={() => {
              onSelect(contact.id);
            }}>
              {contact.id === selectedId ?
                <b>{contact.name}</b> :
                contact.name
              }
            </button>
          </li>
        )}
      </ul>
    </section>
  );
}`},{file:"src/EditContact.js active",lang:"js",code:`import { useState } from 'react';

export default function EditContact(props) {
  return (
    <EditForm
      {...props}
      key={props.savedContact.id}
    />
  );
}

function EditForm({ savedContact, onSave }) {
  const [name, setName] = useState(savedContact.name);
  const [email, setEmail] = useState(savedContact.email);

  return (
    <section>
      <label>
        Name:{' '}
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
        />
      </label>
      <label>
        Email:{' '}
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
      </label>
      <button onClick={() => {
        const updatedData = {
          id: savedContact.id,
          name: name,
          email: email
        };
        onSave(updatedData);
      }}>
        Save
      </button>
      <button onClick={() => {
        setName(savedContact.name);
        setEmail(savedContact.email);
      }}>
        Reset
      </button>
    </section>
  );
}`},{file:"styles.css",lang:"css",code:`ul, li {
  list-style: none;
  margin: 0;
  padding: 0;
}
li { display: inline-block; }
li button {
  padding: 10px;
}
label {
  display: block;
  margin: 10px 0;
}
button {
  margin-right: 10px;
  margin-bottom: 10px;
}`}]},{n:4,title:"Submit a form without Effects",prompt:`<p>This <code>Form</code> component lets you send a message to a friend. When you submit the form, the <code>showForm</code> state variable is set to <code>false</code>. This triggers an Effect calling <code>sendMessage(message)</code>, which sends the message (you can see it in the console). After the message is sent, you see a "Thank you" dialog with an "Open chat" button that lets you get back to the form.</p><p>Your app's users are sending way too many messages. To make chatting a little bit more difficult, you've decided to show the "Thank you" dialog <i>first</i> rather than the form. Change the <code>showForm</code> state variable to initialize to <code>false</code> instead of <code>true</code>. As soon as you make that change, the console will show that an empty message was sent. Something in this logic is wrong!</p><p>What's the root cause of this problem? And how can you fix it?</p>`,hint:'<p>Should the message be sent _because_ the user saw the "Thank you" dialog? Or is it the other way around?</p>',files:[{file:"App.js",lang:"js",code:`import { useState, useEffect } from 'react';

export default function Form() {
  const [showForm, setShowForm] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!showForm) {
      sendMessage(message);
    }
  }, [showForm, message]);

  function handleSubmit(e) {
    e.preventDefault();
    setShowForm(false);
  }

  if (!showForm) {
    return (
      <>
        <h1>Thanks for using our services!</h1>
        <button onClick={() => {
          setMessage('');
          setShowForm(true);
        }}>
          Open chat
        </button>
      </>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <textarea
        placeholder="Message"
        value={message}
        onChange={e => setMessage(e.target.value)}
      />
      <button type="submit" disabled={message === ''}>
        Send
      </button>
    </form>
  );
}

function sendMessage(message) {
  console.log('Sending message: ' + message);
}`},{file:"styles.css",lang:"css",code:"label, textarea { margin-bottom: 10px; display: block; }"}],answer:`<p>The <code>showForm</code> state variable determines whether to show the form or the "Thank you" dialog. However, you aren't sending the message because the "Thank you" dialog was _displayed_. You want to send the message because the user has _submitted the form._ Delete the misleading Effect and move the <code>sendMessage</code> call inside the <code>handleSubmit</code> event handler:</p><p>Notice how in this version, only _submitting the form_ (which is an event) causes the message to be sent. It works equally well regardless of whether <code>showForm</code> is initially set to <code>true</code> or <code>false</code>. (Set it to <code>false</code> and notice no extra console messages.)</p>`,answerFiles:[{file:"App.js",lang:"js",code:`import { useState, useEffect } from 'react';

export default function Form() {
  const [showForm, setShowForm] = useState(true);
  const [message, setMessage] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    setShowForm(false);
    sendMessage(message);
  }

  if (!showForm) {
    return (
      <>
        <h1>Thanks for using our services!</h1>
        <button onClick={() => {
          setMessage('');
          setShowForm(true);
        }}>
          Open chat
        </button>
      </>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <textarea
        placeholder="Message"
        value={message}
        onChange={e => setMessage(e.target.value)}
      />
      <button type="submit" disabled={message === ''}>
        Send
      </button>
    </form>
  );
}

function sendMessage(message) {
  console.log('Sending message: ' + message);
}`},{file:"styles.css",lang:"css",code:"label, textarea { margin-bottom: 10px; display: block; }"}]}]},"lifecycle-of-reactive-effects":{title:"Lifecycle of Reactive Effects",chapter:"Escape Hatches",part:"LEARN REACT",url:"https://react.dev/learn/lifecycle-of-reactive-effects",challenges:[{n:1,title:"Fix reconnecting on every keystroke",prompt:"<p>In this example, the <code>ChatRoom</code> component connects to the chat room when the component mounts, disconnects when it unmounts, and reconnects when you select a different chat room. This behavior is correct, so you need to keep it working.</p><p>However, there is a problem. Whenever you type into the message box input at the bottom, <code>ChatRoom</code> <i>also</i> reconnects to the chat. (You can notice this by clearing the console and typing into the input.) Fix the issue so that this doesn't happen.</p>",hint:"<p>You might need to add a dependency array for this Effect. What dependencies should be there?</p>",files:[{file:"App.js",lang:"js",code:`import { useState, useEffect } from 'react';
import { createConnection } from './chat.js';

const serverUrl = 'https://localhost:1234';

function ChatRoom({ roomId }) {
  const [message, setMessage] = useState('');

  useEffect(() => {
    const connection = createConnection(serverUrl, roomId);
    connection.connect();
    return () => connection.disconnect();
  });

  return (
    <>
      <h1>Welcome to the {roomId} room!</h1>
      <input
        value={message}
        onChange={e => setMessage(e.target.value)}
      />
    </>
  );
}

export default function App() {
  const [roomId, setRoomId] = useState('general');
  return (
    <>
      <label>
        Choose the chat room:{' '}
        <select
          value={roomId}
          onChange={e => setRoomId(e.target.value)}
        >
          <option value="general">general</option>
          <option value="travel">travel</option>
          <option value="music">music</option>
        </select>
      </label>
      <hr />
      <ChatRoom roomId={roomId} />
    </>
  );
}`},{file:"src/chat.js",lang:"js",code:`export function createConnection(serverUrl, roomId) {
  // A real implementation would actually connect to the server
  return {
    connect() {
      console.log('✅ Connecting to "' + roomId + '" room at ' + serverUrl + '...');
    },
    disconnect() {
      console.log('❌ Disconnected from "' + roomId + '" room at ' + serverUrl);
    }
  };
}`},{file:"styles.css",lang:"css",code:`input { display: block; margin-bottom: 20px; }
button { margin-left: 10px; }`}],answer:"<p>This Effect didn't have a dependency array at all, so it re-synchronized after every re-render. First, add a dependency array. Then, make sure that every reactive value used by the Effect is specified in the array. For example, <code>roomId</code> is reactive (because it's a prop), so it should be included in the array. This ensures that when the user selects a different room, the chat reconnects. On the other hand, <code>serverUrl</code> is defined outside the component. This is why it doesn't need to be in the array.</p>",answerFiles:[{file:"App.js",lang:"js",code:`import { useState, useEffect } from 'react';
import { createConnection } from './chat.js';

const serverUrl = 'https://localhost:1234';

function ChatRoom({ roomId }) {
  const [message, setMessage] = useState('');

  useEffect(() => {
    const connection = createConnection(serverUrl, roomId);
    connection.connect();
    return () => connection.disconnect();
  }, [roomId]);

  return (
    <>
      <h1>Welcome to the {roomId} room!</h1>
      <input
        value={message}
        onChange={e => setMessage(e.target.value)}
      />
    </>
  );
}

export default function App() {
  const [roomId, setRoomId] = useState('general');
  return (
    <>
      <label>
        Choose the chat room:{' '}
        <select
          value={roomId}
          onChange={e => setRoomId(e.target.value)}
        >
          <option value="general">general</option>
          <option value="travel">travel</option>
          <option value="music">music</option>
        </select>
      </label>
      <hr />
      <ChatRoom roomId={roomId} />
    </>
  );
}`},{file:"src/chat.js",lang:"js",code:`export function createConnection(serverUrl, roomId) {
  // A real implementation would actually connect to the server
  return {
    connect() {
      console.log('✅ Connecting to "' + roomId + '" room at ' + serverUrl + '...');
    },
    disconnect() {
      console.log('❌ Disconnected from "' + roomId + '" room at ' + serverUrl);
    }
  };
}`},{file:"styles.css",lang:"css",code:`input { display: block; margin-bottom: 20px; }
button { margin-left: 10px; }`}]},{n:2,title:"Switch synchronization on and off",prompt:`<p>In this example, an Effect subscribes to the window <a href="https://developer.mozilla.org/en-US/docs/Web/API/Element/pointermove_event" target="_blank" rel="noopener noreferrer"><code>pointermove</code></a> event to move a pink dot on the screen. Try hovering over the preview area (or touching the screen if you're on a mobile device), and see how the pink dot follows your movement.</p><p>There is also a checkbox. Ticking the checkbox toggles the <code>canMove</code> state variable, but this state variable is not used anywhere in the code. Your task is to change the code so that when <code>canMove</code> is <code>false</code> (the checkbox is ticked off), the dot should stop moving. After you toggle the checkbox back on (and set <code>canMove</code> to <code>true</code>), the box should follow the movement again. In other words, whether the dot can move or not should stay synchronized to whether the checkbox is checked.</p>`,hint:"<p>You can't declare an Effect conditionally. However, the code inside the Effect can use conditions!</p>",files:[{file:"App.js",lang:"js",code:`import { useState, useEffect } from 'react';

export default function App() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [canMove, setCanMove] = useState(true);

  useEffect(() => {
    function handleMove(e) {
      setPosition({ x: e.clientX, y: e.clientY });
    }
    window.addEventListener('pointermove', handleMove);
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  return (
    <>
      <label>
        <input type="checkbox"
          checked={canMove}
          onChange={e => setCanMove(e.target.checked)}
        />
        The dot is allowed to move
      </label>
      <hr />
      <div style={{
        position: 'absolute',
        backgroundColor: 'pink',
        borderRadius: '50%',
        opacity: 0.6,
        transform: \`translate(\${position.x}px, \${position.y}px)\`,
        pointerEvents: 'none',
        left: -20,
        top: -20,
        width: 40,
        height: 40,
      }} />
    </>
  );
}`},{file:"styles.css",lang:"css",code:`body {
  height: 200px;
}`}],answer:"<p>One solution is to wrap the <code>setPosition</code> call into an <code>if (canMove) { ... }</code> condition:</p><p>Alternatively, you could wrap the <i>event subscription</i> logic into an <code>if (canMove) { ... }</code> condition:</p><p>In both of these cases, <code>canMove</code> is a reactive variable that you read inside the Effect. This is why it must be specified in the list of Effect dependencies. This ensures that the Effect re-synchronizes after every change to its value.</p>",answerFiles:[{file:"App.js",lang:"js",code:`import { useState, useEffect } from 'react';

export default function App() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [canMove, setCanMove] = useState(true);

  useEffect(() => {
    function handleMove(e) {
      if (canMove) {
        setPosition({ x: e.clientX, y: e.clientY });
      }
    }
    window.addEventListener('pointermove', handleMove);
    return () => window.removeEventListener('pointermove', handleMove);
  }, [canMove]);

  return (
    <>
      <label>
        <input type="checkbox"
          checked={canMove}
          onChange={e => setCanMove(e.target.checked)}
        />
        The dot is allowed to move
      </label>
      <hr />
      <div style={{
        position: 'absolute',
        backgroundColor: 'pink',
        borderRadius: '50%',
        opacity: 0.6,
        transform: \`translate(\${position.x}px, \${position.y}px)\`,
        pointerEvents: 'none',
        left: -20,
        top: -20,
        width: 40,
        height: 40,
      }} />
    </>
  );
}`},{file:"styles.css",lang:"css",code:`body {
  height: 200px;
}`},{file:"App.js",lang:"js",code:`import { useState, useEffect } from 'react';

export default function App() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [canMove, setCanMove] = useState(true);

  useEffect(() => {
    function handleMove(e) {
      setPosition({ x: e.clientX, y: e.clientY });
    }
    if (canMove) {
      window.addEventListener('pointermove', handleMove);
      return () => window.removeEventListener('pointermove', handleMove);
    }
  }, [canMove]);

  return (
    <>
      <label>
        <input type="checkbox"
          checked={canMove}
          onChange={e => setCanMove(e.target.checked)}
        />
        The dot is allowed to move
      </label>
      <hr />
      <div style={{
        position: 'absolute',
        backgroundColor: 'pink',
        borderRadius: '50%',
        opacity: 0.6,
        transform: \`translate(\${position.x}px, \${position.y}px)\`,
        pointerEvents: 'none',
        left: -20,
        top: -20,
        width: 40,
        height: 40,
      }} />
    </>
  );
}`},{file:"styles.css",lang:"css",code:`body {
  height: 200px;
}`}]},{n:3,title:"Investigate a stale value bug",prompt:`<p>In this example, the pink dot should move when the checkbox is on, and should stop moving when the checkbox is off. The logic for this has already been implemented: the <code>handleMove</code> event handler checks the <code>canMove</code> state variable.</p><p>However, for some reason, the <code>canMove</code> state variable inside <code>handleMove</code> appears to be "stale": it's always <code>true</code>, even after you tick off the checkbox. How is this possible? Find the mistake in the code and fix it.</p>`,hint:"<p>If you see a linter rule being suppressed, remove the suppression! That's where the mistakes usually are.</p>",files:[{file:"{expectedErrors: {'react-compiler': [16]}}",lang:"js",code:`import { useState, useEffect } from 'react';

export default function App() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [canMove, setCanMove] = useState(true);

  function handleMove(e) {
    if (canMove) {
      setPosition({ x: e.clientX, y: e.clientY });
    }
  }

  useEffect(() => {
    window.addEventListener('pointermove', handleMove);
    return () => window.removeEventListener('pointermove', handleMove);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <label>
        <input type="checkbox"
          checked={canMove}
          onChange={e => setCanMove(e.target.checked)}
        />
        The dot is allowed to move
      </label>
      <hr />
      <div style={{
        position: 'absolute',
        backgroundColor: 'pink',
        borderRadius: '50%',
        opacity: 0.6,
        transform: \`translate(\${position.x}px, \${position.y}px)\`,
        pointerEvents: 'none',
        left: -20,
        top: -20,
        width: 40,
        height: 40,
      }} />
    </>
  );
}`},{file:"styles.css",lang:"css",code:`body {
  height: 200px;
}`}],answer:`<p>The problem with the original code was suppressing the dependency linter. If you remove the suppression, you'll see that this Effect depends on the <code>handleMove</code> function. This makes sense: <code>handleMove</code> is declared inside the component body, which makes it a reactive value. Every reactive value must be specified as a dependency, or it can potentially get stale over time!</p><p>The author of the original code has "lied" to React by saying that the Effect does not depend (<code>[]</code>) on any reactive values. This is why React did not re-synchronize the Effect after <code>canMove</code> has changed (and <code>handleMove</code> with it). Because React did not re-synchronize the Effect, the <code>handleMove</code> attached as a listener is the <code>handleMove</code> function created during the initial render. During the initial render, <code>canMove</code> was <code>true</code>, which is why <code>handleMove</code> from the initial render will forever see that value.</p><p><b>If you never suppress the linter, you will never see problems with stale values.</b> There are a few different ways to solve this bug, but you should always start by removing the linter suppression. Then change the code to fix the lint error.</p><p>You can change the Effect dependencies to <code>[handleMove]</code>, but since it's going to be a newly defined function for every render, you might as well remove dependencies array altogether. Then the Effect <i>will</i> re-synchronize after every re-render:</p><p>This solution works, but it's not ideal. If you put <code>console.log('Resubscribing')</code> inside the Effect, you'll notice that it resubscribes after every re-render. Resubscribing is fast, but it would still be nice to avoid doing it so often.</p><p>A better fix would be to move the <code>handleMove</code> function <i>inside</i> the Effect. Then <code>handleMove</code> won't be a reactive value, and so your Effect won't depend on a function. Instead, it will need to depend on <code>canMove</code> which your code now reads from inside the Effect. This matches the behavior you wanted, since your Effect will now stay synchronized with the value of <code>canMove</code>:</p><p>Try adding <code>console.log('Resubscribing')</code> inside the Effect body and notice that now it only resubscribes when you toggle the checkbox (<code>canMove</code> changes) or edit the code. This makes it better than the previous approach that always resubscribed.</p><p>You'll learn a more general approach to this type of problem in <a href="/learn/separating-events-from-effects" target="_blank" rel="noopener noreferrer">Separating Events from Effects.</a></p>`,answerFiles:[{file:"App.js",lang:"js",code:`import { useState, useEffect } from 'react';

export default function App() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [canMove, setCanMove] = useState(true);

  function handleMove(e) {
    if (canMove) {
      setPosition({ x: e.clientX, y: e.clientY });
    }
  }

  useEffect(() => {
    window.addEventListener('pointermove', handleMove);
    return () => window.removeEventListener('pointermove', handleMove);
  });

  return (
    <>
      <label>
        <input type="checkbox"
          checked={canMove}
          onChange={e => setCanMove(e.target.checked)}
        />
        The dot is allowed to move
      </label>
      <hr />
      <div style={{
        position: 'absolute',
        backgroundColor: 'pink',
        borderRadius: '50%',
        opacity: 0.6,
        transform: \`translate(\${position.x}px, \${position.y}px)\`,
        pointerEvents: 'none',
        left: -20,
        top: -20,
        width: 40,
        height: 40,
      }} />
    </>
  );
}`},{file:"styles.css",lang:"css",code:`body {
  height: 200px;
}`},{file:"App.js",lang:"js",code:`import { useState, useEffect } from 'react';

export default function App() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [canMove, setCanMove] = useState(true);

  useEffect(() => {
    function handleMove(e) {
      if (canMove) {
        setPosition({ x: e.clientX, y: e.clientY });
      }
    }

    window.addEventListener('pointermove', handleMove);
    return () => window.removeEventListener('pointermove', handleMove);
  }, [canMove]);

  return (
    <>
      <label>
        <input type="checkbox"
          checked={canMove}
          onChange={e => setCanMove(e.target.checked)}
        />
        The dot is allowed to move
      </label>
      <hr />
      <div style={{
        position: 'absolute',
        backgroundColor: 'pink',
        borderRadius: '50%',
        opacity: 0.6,
        transform: \`translate(\${position.x}px, \${position.y}px)\`,
        pointerEvents: 'none',
        left: -20,
        top: -20,
        width: 40,
        height: 40,
      }} />
    </>
  );
}`},{file:"styles.css",lang:"css",code:`body {
  height: 200px;
}`}]},{n:4,title:"Fix a connection switch",prompt:"<p>In this example, the chat service in <code>chat.js</code> exposes two different APIs: <code>createEncryptedConnection</code> and <code>createUnencryptedConnection</code>. The root <code>App</code> component lets the user choose whether to use encryption or not, and then passes down the corresponding API method to the child <code>ChatRoom</code> component as the <code>createConnection</code> prop.</p><p>Notice that initially, the console logs say the connection is not encrypted. Try toggling the checkbox on: nothing will happen. However, if you change the selected room after that, then the chat will reconnect <i>and</i> enable encryption (as you'll see from the console messages). This is a bug. Fix the bug so that toggling the checkbox <i>also</i> causes the chat to reconnect.</p>",hint:"<p>Suppressing the linter is always suspicious. Could this be a bug?</p>",files:[{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import ChatRoom from './ChatRoom.js';
import {
  createEncryptedConnection,
  createUnencryptedConnection,
} from './chat.js';

export default function App() {
  const [roomId, setRoomId] = useState('general');
  const [isEncrypted, setIsEncrypted] = useState(false);
  return (
    <>
      <label>
        Choose the chat room:{' '}
        <select
          value={roomId}
          onChange={e => setRoomId(e.target.value)}
        >
          <option value="general">general</option>
          <option value="travel">travel</option>
          <option value="music">music</option>
        </select>
      </label>
      <label>
        <input
          type="checkbox"
          checked={isEncrypted}
          onChange={e => setIsEncrypted(e.target.checked)}
        />
        Enable encryption
      </label>
      <hr />
      <ChatRoom
        roomId={roomId}
        createConnection={isEncrypted ?
          createEncryptedConnection :
          createUnencryptedConnection
        }
      />
    </>
  );
}`},{file:"{expectedErrors: {'react-compiler': [8]}} src/ChatRoom.js active",lang:"js",code:`import { useEffect } from 'react';

export default function ChatRoom({ roomId, createConnection }) {
  useEffect(() => {
    const connection = createConnection(roomId);
    connection.connect();
    return () => connection.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roomId]);

  return <h1>Welcome to the {roomId} room!</h1>;
}`},{file:"src/chat.js",lang:"js",code:`export function createEncryptedConnection(roomId) {
  // A real implementation would actually connect to the server
  return {
    connect() {
      console.log('✅ 🔐 Connecting to "' + roomId + '... (encrypted)');
    },
    disconnect() {
      console.log('❌ 🔐 Disconnected from "' + roomId + '" room (encrypted)');
    }
  };
}

export function createUnencryptedConnection(roomId) {
  // A real implementation would actually connect to the server
  return {
    connect() {
      console.log('✅ Connecting to "' + roomId + '... (unencrypted)');
    },
    disconnect() {
      console.log('❌ Disconnected from "' + roomId + '" room (unencrypted)');
    }
  };
}`},{file:"styles.css",lang:"css",code:"label { display: block; margin-bottom: 10px; }"}],answer:`<p>If you remove the linter suppression, you will see a lint error. The problem is that <code>createConnection</code> is a prop, so it's a reactive value. It can change over time! (And indeed, it should--when the user ticks the checkbox, the parent component passes a different value of the <code>createConnection</code> prop.) This is why it should be a dependency. Include it in the list to fix the bug:</p><p>It is correct that <code>createConnection</code> is a dependency. However, this code is a bit fragile because someone could edit the <code>App</code> component to pass an inline function as the value of this prop. In that case, its value would be different every time the <code>App</code> component re-renders, so the Effect might re-synchronize too often. To avoid this, you can pass <code>isEncrypted</code> down instead:</p><p>In this version, the <code>App</code> component passes a boolean prop instead of a function. Inside the Effect, you decide which function to use. Since both <code>createEncryptedConnection</code> and <code>createUnencryptedConnection</code> are declared outside the component, they aren't reactive, and don't need to be dependencies. You'll learn more about this in <a href="/learn/removing-effect-dependencies" target="_blank" rel="noopener noreferrer">Removing Effect Dependencies.</a></p>`,answerFiles:[{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import ChatRoom from './ChatRoom.js';
import {
  createEncryptedConnection,
  createUnencryptedConnection,
} from './chat.js';

export default function App() {
  const [roomId, setRoomId] = useState('general');
  const [isEncrypted, setIsEncrypted] = useState(false);
  return (
    <>
      <label>
        Choose the chat room:{' '}
        <select
          value={roomId}
          onChange={e => setRoomId(e.target.value)}
        >
          <option value="general">general</option>
          <option value="travel">travel</option>
          <option value="music">music</option>
        </select>
      </label>
      <label>
        <input
          type="checkbox"
          checked={isEncrypted}
          onChange={e => setIsEncrypted(e.target.checked)}
        />
        Enable encryption
      </label>
      <hr />
      <ChatRoom
        roomId={roomId}
        createConnection={isEncrypted ?
          createEncryptedConnection :
          createUnencryptedConnection
        }
      />
    </>
  );
}`},{file:"src/ChatRoom.js active",lang:"js",code:`import { useEffect } from 'react';

export default function ChatRoom({ roomId, createConnection }) {
  useEffect(() => {
    const connection = createConnection(roomId);
    connection.connect();
    return () => connection.disconnect();
  }, [roomId, createConnection]);

  return <h1>Welcome to the {roomId} room!</h1>;
}`},{file:"src/chat.js",lang:"js",code:`export function createEncryptedConnection(roomId) {
  // A real implementation would actually connect to the server
  return {
    connect() {
      console.log('✅ 🔐 Connecting to "' + roomId + '... (encrypted)');
    },
    disconnect() {
      console.log('❌ 🔐 Disconnected from "' + roomId + '" room (encrypted)');
    }
  };
}

export function createUnencryptedConnection(roomId) {
  // A real implementation would actually connect to the server
  return {
    connect() {
      console.log('✅ Connecting to "' + roomId + '... (unencrypted)');
    },
    disconnect() {
      console.log('❌ Disconnected from "' + roomId + '" room (unencrypted)');
    }
  };
}`},{file:"styles.css",lang:"css",code:"label { display: block; margin-bottom: 10px; }"},{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import ChatRoom from './ChatRoom.js';

export default function App() {
  const [roomId, setRoomId] = useState('general');
  const [isEncrypted, setIsEncrypted] = useState(false);
  return (
    <>
      <label>
        Choose the chat room:{' '}
        <select
          value={roomId}
          onChange={e => setRoomId(e.target.value)}
        >
          <option value="general">general</option>
          <option value="travel">travel</option>
          <option value="music">music</option>
        </select>
      </label>
      <label>
        <input
          type="checkbox"
          checked={isEncrypted}
          onChange={e => setIsEncrypted(e.target.checked)}
        />
        Enable encryption
      </label>
      <hr />
      <ChatRoom
        roomId={roomId}
        isEncrypted={isEncrypted}
      />
    </>
  );
}`},{file:"src/ChatRoom.js active",lang:"js",code:`import { useEffect } from 'react';
import {
  createEncryptedConnection,
  createUnencryptedConnection,
} from './chat.js';

export default function ChatRoom({ roomId, isEncrypted }) {
  useEffect(() => {
    const createConnection = isEncrypted ?
      createEncryptedConnection :
      createUnencryptedConnection;
    const connection = createConnection(roomId);
    connection.connect();
    return () => connection.disconnect();
  }, [roomId, isEncrypted]);

  return <h1>Welcome to the {roomId} room!</h1>;
}`},{file:"src/chat.js",lang:"js",code:`export function createEncryptedConnection(roomId) {
  // A real implementation would actually connect to the server
  return {
    connect() {
      console.log('✅ 🔐 Connecting to "' + roomId + '... (encrypted)');
    },
    disconnect() {
      console.log('❌ 🔐 Disconnected from "' + roomId + '" room (encrypted)');
    }
  };
}

export function createUnencryptedConnection(roomId) {
  // A real implementation would actually connect to the server
  return {
    connect() {
      console.log('✅ Connecting to "' + roomId + '... (unencrypted)');
    },
    disconnect() {
      console.log('❌ Disconnected from "' + roomId + '" room (unencrypted)');
    }
  };
}`},{file:"styles.css",lang:"css",code:"label { display: block; margin-bottom: 10px; }"}]},{n:5,title:"Populate a chain of select boxes",prompt:`<p>In this example, there are two select boxes. One select box lets the user pick a planet. Another select box lets the user pick a place <i>on that planet.</i> The second box doesn't work yet. Your task is to make it show the places on the chosen planet.</p><p>Look at how the first select box works. It populates the <code>planetList</code> state with the result from the <code>"/planets"</code> API call. The currently selected planet's ID is kept in the <code>planetId</code> state variable. You need to find where to add some additional code so that the <code>placeList</code> state variable is populated with the result of the <code>"/planets/" + planetId + "/places"</code> API call.</p><p>If you implement this right, selecting a planet should populate the place list. Changing a planet should change the place list.</p>`,hint:"<p>If you have two independent synchronization processes, you need to write two separate Effects.</p>",files:[{file:"src/App.js",lang:"js",code:`import { useState, useEffect } from 'react';
import { fetchData } from './api.js';

export default function Page() {
  const [planetList, setPlanetList] = useState([])
  const [planetId, setPlanetId] = useState('');

  const [placeList, setPlaceList] = useState([]);
  const [placeId, setPlaceId] = useState('');

  useEffect(() => {
    let ignore = false;
    fetchData('/planets').then(result => {
      if (!ignore) {
        console.log('Fetched a list of planets.');
        setPlanetList(result);
        setPlanetId(result[0].id); // Select the first planet
      }
    });
    return () => {
      ignore = true;
    }
  }, []);

  return (
    <>
      <label>
        Pick a planet:{' '}
        <select value={planetId} onChange={e => {
          setPlanetId(e.target.value);
        }}>
          {planetList.map(planet =>
            <option key={planet.id} value={planet.id}>{planet.name}</option>
          )}
        </select>
      </label>
      <label>
        Pick a place:{' '}
        <select value={placeId} onChange={e => {
          setPlaceId(e.target.value);
        }}>
          {placeList.map(place =>
            <option key={place.id} value={place.id}>{place.name}</option>
          )}
        </select>
      </label>
      <hr />
      <p>You are going to: {placeId || '???'} on {planetId || '???'} </p>
    </>
  );
}`},{file:"src/api.js hidden",lang:"js",code:`export function fetchData(url) {
  if (url === '/planets') {
    return fetchPlanets();
  } else if (url.startsWith('/planets/')) {
    const match = url.match(/^\\/planets\\/([\\w-]+)\\/places(\\/)?$/);
    if (!match || !match[1] || !match[1].length) {
      throw Error('Expected URL like "/planets/earth/places". Received: "' + url + '".');
    }
    return fetchPlaces(match[1]);
  } else throw Error('Expected URL like "/planets" or "/planets/earth/places". Received: "' + url + '".');
}

async function fetchPlanets() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([{
        id: 'earth',
        name: 'Earth'
      }, {
        id: 'venus',
        name: 'Venus'
      }, {
        id: 'mars',
        name: 'Mars'
      }]);
    }, 1000);
  });
}

async function fetchPlaces(planetId) {
  if (typeof planetId !== 'string') {
    throw Error(
      'fetchPlaces(planetId) expects a string argument. ' +
      'Instead received: ' + planetId + '.'
    );
  }
  return new Promise(resolve => {
    setTimeout(() => {
      if (planetId === 'earth') {
        resolve([{
          id: 'laos',
          name: 'Laos'
        }, {
          id: 'spain',
          name: 'Spain'
        }, {
          id: 'vietnam',
          name: 'Vietnam'
        }]);
      } else if (planetId === 'venus') {
        resolve([{
          id: 'aurelia',
          name: 'Aurelia'
        }, {
          id: 'diana-chasma',
          name: 'Diana Chasma'
        }, {
          id: 'kumsong-vallis',
          name: 'Kŭmsŏng Vallis'
        }]);
      } else if (planetId === 'mars') {
        resolve([{
          id: 'aluminum-city',
          name: 'Aluminum City'
        }, {
          id: 'new-new-york',
          name: 'New New York'
        }, {
          id: 'vishniac',
          name: 'Vishniac'
        }]);
      } else throw Error('Unknown planet ID: ' + planetId);
    }, 1000);
  });
}`},{file:"styles.css",lang:"css",code:"label { display: block; margin-bottom: 10px; }"}],answer:"<p>There are two independent synchronization processes:</p><ul><li>The first select box is synchronized to the remote list of planets.</li><li>The second select box is synchronized to the remote list of places for the current <code>planetId</code>.</li></ul><p>This is why it makes sense to describe them as two separate Effects. Here's an example of how you could do this:</p><p>This code is a bit repetitive. However, that's not a good reason to combine it into a single Effect! If you did this, you'd have to combine both Effect's dependencies into one list, and then changing the planet would refetch the list of all planets. Effects are not a tool for code reuse.</p><p>Instead, to reduce repetition, you can extract some logic into a custom Hook like <code>useSelectOptions</code> below:</p><p>Check the <code>useSelectOptions.js</code> tab in the sandbox to see how it works. Ideally, most Effects in your application should eventually be replaced by custom Hooks, whether written by you or by the community. Custom Hooks hide the synchronization logic, so the calling component doesn't know about the Effect. As you keep working on your app, you'll develop a palette of Hooks to choose from, and eventually you won't need to write Effects in your components very often.</p>",answerFiles:[{file:"src/App.js",lang:"js",code:`import { useState, useEffect } from 'react';
import { fetchData } from './api.js';

export default function Page() {
  const [planetList, setPlanetList] = useState([])
  const [planetId, setPlanetId] = useState('');

  const [placeList, setPlaceList] = useState([]);
  const [placeId, setPlaceId] = useState('');

  useEffect(() => {
    let ignore = false;
    fetchData('/planets').then(result => {
      if (!ignore) {
        console.log('Fetched a list of planets.');
        setPlanetList(result);
        setPlanetId(result[0].id); // Select the first planet
      }
    });
    return () => {
      ignore = true;
    }
  }, []);

  useEffect(() => {
    if (planetId === '') {
      // Nothing is selected in the first box yet
      return;
    }

    let ignore = false;
    fetchData('/planets/' + planetId + '/places').then(result => {
      if (!ignore) {
        console.log('Fetched a list of places on "' + planetId + '".');
        setPlaceList(result);
        setPlaceId(result[0].id); // Select the first place
      }
    });
    return () => {
      ignore = true;
    }
  }, [planetId]);

  return (
    <>
      <label>
        Pick a planet:{' '}
        <select value={planetId} onChange={e => {
          setPlanetId(e.target.value);
        }}>
          {planetList.map(planet =>
            <option key={planet.id} value={planet.id}>{planet.name}</option>
          )}
        </select>
      </label>
      <label>
        Pick a place:{' '}
        <select value={placeId} onChange={e => {
          setPlaceId(e.target.value);
        }}>
          {placeList.map(place =>
            <option key={place.id} value={place.id}>{place.name}</option>
          )}
        </select>
      </label>
      <hr />
      <p>You are going to: {placeId || '???'} on {planetId || '???'} </p>
    </>
  );
}`},{file:"src/api.js hidden",lang:"js",code:`export function fetchData(url) {
  if (url === '/planets') {
    return fetchPlanets();
  } else if (url.startsWith('/planets/')) {
    const match = url.match(/^\\/planets\\/([\\w-]+)\\/places(\\/)?$/);
    if (!match || !match[1] || !match[1].length) {
      throw Error('Expected URL like "/planets/earth/places". Received: "' + url + '".');
    }
    return fetchPlaces(match[1]);
  } else throw Error('Expected URL like "/planets" or "/planets/earth/places". Received: "' + url + '".');
}

async function fetchPlanets() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([{
        id: 'earth',
        name: 'Earth'
      }, {
        id: 'venus',
        name: 'Venus'
      }, {
        id: 'mars',
        name: 'Mars'
      }]);
    }, 1000);
  });
}

async function fetchPlaces(planetId) {
  if (typeof planetId !== 'string') {
    throw Error(
      'fetchPlaces(planetId) expects a string argument. ' +
      'Instead received: ' + planetId + '.'
    );
  }
  return new Promise(resolve => {
    setTimeout(() => {
      if (planetId === 'earth') {
        resolve([{
          id: 'laos',
          name: 'Laos'
        }, {
          id: 'spain',
          name: 'Spain'
        }, {
          id: 'vietnam',
          name: 'Vietnam'
        }]);
      } else if (planetId === 'venus') {
        resolve([{
          id: 'aurelia',
          name: 'Aurelia'
        }, {
          id: 'diana-chasma',
          name: 'Diana Chasma'
        }, {
          id: 'kumsong-vallis',
          name: 'Kŭmsŏng Vallis'
        }]);
      } else if (planetId === 'mars') {
        resolve([{
          id: 'aluminum-city',
          name: 'Aluminum City'
        }, {
          id: 'new-new-york',
          name: 'New New York'
        }, {
          id: 'vishniac',
          name: 'Vishniac'
        }]);
      } else throw Error('Unknown planet ID: ' + planetId);
    }, 1000);
  });
}`},{file:"styles.css",lang:"css",code:"label { display: block; margin-bottom: 10px; }"},{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import { useSelectOptions } from './useSelectOptions.js';

export default function Page() {
  const [
    planetList,
    planetId,
    setPlanetId
  ] = useSelectOptions('/planets');

  const [
    placeList,
    placeId,
    setPlaceId
  ] = useSelectOptions(planetId ? \`/planets/\${planetId}/places\` : null);

  return (
    <>
      <label>
        Pick a planet:{' '}
        <select value={planetId} onChange={e => {
          setPlanetId(e.target.value);
        }}>
          {planetList?.map(planet =>
            <option key={planet.id} value={planet.id}>{planet.name}</option>
          )}
        </select>
      </label>
      <label>
        Pick a place:{' '}
        <select value={placeId} onChange={e => {
          setPlaceId(e.target.value);
        }}>
          {placeList?.map(place =>
            <option key={place.id} value={place.id}>{place.name}</option>
          )}
        </select>
      </label>
      <hr />
      <p>You are going to: {placeId || '...'} on {planetId || '...'} </p>
    </>
  );
}`},{file:"src/useSelectOptions.js",lang:"js",code:`import { useState, useEffect } from 'react';
import { fetchData } from './api.js';

export function useSelectOptions(url) {
  const [list, setList] = useState(null);
  const [selectedId, setSelectedId] = useState('');
  useEffect(() => {
    if (url === null) {
      return;
    }

    let ignore = false;
    fetchData(url).then(result => {
      if (!ignore) {
        setList(result);
        setSelectedId(result[0].id);
      }
    });
    return () => {
      ignore = true;
    }
  }, [url]);
  return [list, selectedId, setSelectedId];
}`},{file:"src/api.js hidden",lang:"js",code:`export function fetchData(url) {
  if (url === '/planets') {
    return fetchPlanets();
  } else if (url.startsWith('/planets/')) {
    const match = url.match(/^\\/planets\\/([\\w-]+)\\/places(\\/)?$/);
    if (!match || !match[1] || !match[1].length) {
      throw Error('Expected URL like "/planets/earth/places". Received: "' + url + '".');
    }
    return fetchPlaces(match[1]);
  } else throw Error('Expected URL like "/planets" or "/planets/earth/places". Received: "' + url + '".');
}

async function fetchPlanets() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([{
        id: 'earth',
        name: 'Earth'
      }, {
        id: 'venus',
        name: 'Venus'
      }, {
        id: 'mars',
        name: 'Mars'
      }]);
    }, 1000);
  });
}

async function fetchPlaces(planetId) {
  if (typeof planetId !== 'string') {
    throw Error(
      'fetchPlaces(planetId) expects a string argument. ' +
      'Instead received: ' + planetId + '.'
    );
  }
  return new Promise(resolve => {
    setTimeout(() => {
      if (planetId === 'earth') {
        resolve([{
          id: 'laos',
          name: 'Laos'
        }, {
          id: 'spain',
          name: 'Spain'
        }, {
          id: 'vietnam',
          name: 'Vietnam'
        }]);
      } else if (planetId === 'venus') {
        resolve([{
          id: 'aurelia',
          name: 'Aurelia'
        }, {
          id: 'diana-chasma',
          name: 'Diana Chasma'
        }, {
          id: 'kumsong-vallis',
          name: 'Kŭmsŏng Vallis'
        }]);
      } else if (planetId === 'mars') {
        resolve([{
          id: 'aluminum-city',
          name: 'Aluminum City'
        }, {
          id: 'new-new-york',
          name: 'New New York'
        }, {
          id: 'vishniac',
          name: 'Vishniac'
        }]);
      } else throw Error('Unknown planet ID: ' + planetId);
    }, 1000);
  });
}`},{file:"styles.css",lang:"css",code:"label { display: block; margin-bottom: 10px; }"}]}]},"separating-events-from-effects":{title:"Separating Events from Effects",chapter:"Escape Hatches",part:"LEARN REACT",url:"https://react.dev/learn/separating-events-from-effects",challenges:[{n:1,title:"Fix a variable that doesn't update",prompt:"<p>This <code>Timer</code> component keeps a <code>count</code> state variable which increases every second. The value by which it's increasing is stored in the <code>increment</code> state variable. You can control the <code>increment</code> variable with the plus and minus buttons.</p><p>However, no matter how many times you click the plus button, the counter is still incremented by one every second. What's wrong with this code? Why is <code>increment</code> always equal to <code>1</code> inside the Effect's code? Find the mistake and fix it.</p>",hint:"<p>To fix this code, it's enough to follow the rules.</p>",files:[{file:"{expectedErrors: {'react-compiler': [14]}}",lang:"js",code:`import { useState, useEffect } from 'react';

export default function Timer() {
  const [count, setCount] = useState(0);
  const [increment, setIncrement] = useState(1);

  useEffect(() => {
    const id = setInterval(() => {
      setCount(c => c + increment);
    }, 1000);
    return () => {
      clearInterval(id);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <h1>
        Counter: {count}
        <button onClick={() => setCount(0)}>Reset</button>
      </h1>
      <hr />
      <p>
        Every second, increment by:
        <button disabled={increment === 0} onClick={() => {
          setIncrement(i => i - 1);
        }}>–</button>
        <b>{increment}</b>
        <button onClick={() => {
          setIncrement(i => i + 1);
        }}>+</button>
      </p>
    </>
  );
}`},{file:"styles.css",lang:"css",code:"button { margin: 10px; }"}],answer:`<p>As usual, when you're looking for bugs in Effects, start by searching for linter suppressions.</p><p>If you remove the suppression comment, React will tell you that this Effect's code depends on <code>increment</code>, but you "lied" to React by claiming that this Effect does not depend on any reactive values (<code>[]</code>). Add <code>increment</code> to the dependency array:</p><p>Now, when <code>increment</code> changes, React will re-synchronize your Effect, which will restart the interval.</p>`,answerFiles:[{file:"App.js",lang:"js",code:`import { useState, useEffect } from 'react';

export default function Timer() {
  const [count, setCount] = useState(0);
  const [increment, setIncrement] = useState(1);

  useEffect(() => {
    const id = setInterval(() => {
      setCount(c => c + increment);
    }, 1000);
    return () => {
      clearInterval(id);
    };
  }, [increment]);

  return (
    <>
      <h1>
        Counter: {count}
        <button onClick={() => setCount(0)}>Reset</button>
      </h1>
      <hr />
      <p>
        Every second, increment by:
        <button disabled={increment === 0} onClick={() => {
          setIncrement(i => i - 1);
        }}>–</button>
        <b>{increment}</b>
        <button onClick={() => {
          setIncrement(i => i + 1);
        }}>+</button>
      </p>
    </>
  );
}`},{file:"styles.css",lang:"css",code:"button { margin: 10px; }"}]},{n:2,title:"Fix a freezing counter",prompt:"<p>This <code>Timer</code> component keeps a <code>count</code> state variable which increases every second. The value by which it's increasing is stored in the <code>increment</code> state variable, which you can control it with the plus and minus buttons. For example, try pressing the plus button nine times, and notice that the <code>count</code> now increases each second by ten rather than by one.</p><p>There is a small issue with this user interface. You might notice that if you keep pressing the plus or minus buttons faster than once per second, the timer itself seems to pause. It only resumes after a second passes since the last time you've pressed either button. Find why this is happening, and fix the issue so that the timer ticks on <i>every</i> second without interruptions.</p>",hint:'<p>It seems like the Effect which sets up the timer "reacts" to the <code>increment</code> value. Does the line that uses the current <code>increment</code> value in order to call <code>setCount</code> really need to be reactive?</p>',files:[{file:"App.js",lang:"js",code:`import { useState, useEffect } from 'react';
import { useEffectEvent } from 'react';

export default function Timer() {
  const [count, setCount] = useState(0);
  const [increment, setIncrement] = useState(1);

  useEffect(() => {
    const id = setInterval(() => {
      setCount(c => c + increment);
    }, 1000);
    return () => {
      clearInterval(id);
    };
  }, [increment]);

  return (
    <>
      <h1>
        Counter: {count}
        <button onClick={() => setCount(0)}>Reset</button>
      </h1>
      <hr />
      <p>
        Every second, increment by:
        <button disabled={increment === 0} onClick={() => {
          setIncrement(i => i - 1);
        }}>–</button>
        <b>{increment}</b>
        <button onClick={() => {
          setIncrement(i => i + 1);
        }}>+</button>
      </p>
    </>
  );
}`},{file:"styles.css",lang:"css",code:"button { margin: 10px; }"}],answer:"<p>The issue is that the code inside the Effect uses the <code>increment</code> state variable. Since it's a dependency of your Effect, every change to <code>increment</code> causes the Effect to re-synchronize, which causes the interval to clear. If you keep clearing the interval every time before it has a chance to fire, it will appear as if the timer has stalled.</p><p>To solve the issue, extract an <code>onTick</code> Effect Event from the Effect:</p><p>Since <code>onTick</code> is an Effect Event, the code inside it isn't reactive. The change to <code>increment</code> does not trigger any Effects.</p>",answerFiles:[{file:"App.js",lang:"js",code:`import { useState, useEffect } from 'react';
import { useEffectEvent } from 'react';

export default function Timer() {
  const [count, setCount] = useState(0);
  const [increment, setIncrement] = useState(1);

  const onTick = useEffectEvent(() => {
    setCount(c => c + increment);
  });

  useEffect(() => {
    const id = setInterval(() => {
      onTick();
    }, 1000);
    return () => {
      clearInterval(id);
    };
  }, []);

  return (
    <>
      <h1>
        Counter: {count}
        <button onClick={() => setCount(0)}>Reset</button>
      </h1>
      <hr />
      <p>
        Every second, increment by:
        <button disabled={increment === 0} onClick={() => {
          setIncrement(i => i - 1);
        }}>–</button>
        <b>{increment}</b>
        <button onClick={() => {
          setIncrement(i => i + 1);
        }}>+</button>
      </p>
    </>
  );
}`},{file:"styles.css",lang:"css",code:"button { margin: 10px; }"}]},{n:3,title:"Fix a non-adjustable delay",prompt:`<p>In this example, you can customize the interval delay. It's stored in a <code>delay</code> state variable which is updated by two buttons. However, even if you press the "plus 100 ms" button until the <code>delay</code> is 1000 milliseconds (that is, a second), you'll notice that the timer still increments very fast (every 100 ms). It's as if your changes to the <code>delay</code> are ignored. Find and fix the bug.</p>`,hint:"<p>Code inside Effect Events is not reactive. Are there cases in which you would _want_ the <code>setInterval</code> call to re-run?</p>",files:[{file:"App.js",lang:"js",code:`import { useState, useEffect } from 'react';
import { useEffectEvent } from 'react';

export default function Timer() {
  const [count, setCount] = useState(0);
  const [increment, setIncrement] = useState(1);
  const [delay, setDelay] = useState(100);

  const onTick = useEffectEvent(() => {
    setCount(c => c + increment);
  });

  const onMount = useEffectEvent(() => {
    return setInterval(() => {
      onTick();
    }, delay);
  });

  useEffect(() => {
    const id = onMount();
    return () => {
      clearInterval(id);
    }
  }, []);

  return (
    <>
      <h1>
        Counter: {count}
        <button onClick={() => setCount(0)}>Reset</button>
      </h1>
      <hr />
      <p>
        Increment by:
        <button disabled={increment === 0} onClick={() => {
          setIncrement(i => i - 1);
        }}>–</button>
        <b>{increment}</b>
        <button onClick={() => {
          setIncrement(i => i + 1);
        }}>+</button>
      </p>
      <p>
        Increment delay:
        <button disabled={delay === 100} onClick={() => {
          setDelay(d => d - 100);
        }}>–100 ms</button>
        <b>{delay} ms</b>
        <button onClick={() => {
          setDelay(d => d + 100);
        }}>+100 ms</button>
      </p>
    </>
  );
}`},{file:"styles.css",lang:"css",code:"button { margin: 10px; }"}],answer:`<p>The problem with the above example is that it extracted an Effect Event called <code>onMount</code> without considering what the code should actually be doing. You should only extract Effect Events for a specific reason: when you want to make a part of your code non-reactive. However, the <code>setInterval</code> call <i>should</i> be reactive with respect to the <code>delay</code> state variable. If the <code>delay</code> changes, you want to set up the interval from scratch! To fix this code, pull all the reactive code back inside the Effect:</p><p>In general, you should be suspicious of functions like <code>onMount</code> that focus on the <i>timing</i> rather than the <i>purpose</i> of a piece of code. It may feel "more descriptive" at first but it obscures your intent. As a rule of thumb, Effect Events should correspond to something that happens from the <i>user's</i> perspective. For example, <code>onMessage</code>, <code>onTick</code>, <code>onVisit</code>, or <code>onConnected</code> are good Effect Event names. Code inside them would likely not need to be reactive. On the other hand, <code>onMount</code>, <code>onUpdate</code>, <code>onUnmount</code>, or <code>onAfterRender</code> are so generic that it's easy to accidentally put code that <i>should</i> be reactive into them. This is why you should name your Effect Events after <i>what the user thinks has happened,</i> not when some code happened to run.</p>`,answerFiles:[{file:"App.js",lang:"js",code:`import { useState, useEffect } from 'react';
import { useEffectEvent } from 'react';

export default function Timer() {
  const [count, setCount] = useState(0);
  const [increment, setIncrement] = useState(1);
  const [delay, setDelay] = useState(100);

  const onTick = useEffectEvent(() => {
    setCount(c => c + increment);
  });

  useEffect(() => {
    const id = setInterval(() => {
      onTick();
    }, delay);
    return () => {
      clearInterval(id);
    }
  }, [delay]);

  return (
    <>
      <h1>
        Counter: {count}
        <button onClick={() => setCount(0)}>Reset</button>
      </h1>
      <hr />
      <p>
        Increment by:
        <button disabled={increment === 0} onClick={() => {
          setIncrement(i => i - 1);
        }}>–</button>
        <b>{increment}</b>
        <button onClick={() => {
          setIncrement(i => i + 1);
        }}>+</button>
      </p>
      <p>
        Increment delay:
        <button disabled={delay === 100} onClick={() => {
          setDelay(d => d - 100);
        }}>–100 ms</button>
        <b>{delay} ms</b>
        <button onClick={() => {
          setDelay(d => d + 100);
        }}>+100 ms</button>
      </p>
    </>
  );
}`},{file:"styles.css",lang:"css",code:"button { margin: 10px; }"}]},{n:4,title:"Fix a delayed notification",prompt:`<p>When you join a chat room, this component shows a notification. However, it doesn't show the notification immediately. Instead, the notification is artificially delayed by two seconds so that the user has a chance to look around the UI.</p><p>This almost works, but there is a bug. Try changing the dropdown from "general" to "travel" and then to "music" very quickly. If you do it fast enough, you will see two notifications (as expected!) but they will <i>both</i> say "Welcome to music".</p><p>Fix it so that when you switch from "general" to "travel" and then to "music" very quickly, you see two notifications, the first one being "Welcome to travel" and the second one being "Welcome to music". (For an additional challenge, assuming you've <i>already</i> made the notifications show the correct rooms, change the code so that only the latter notification is displayed.)</p>`,hint:"<p>Your Effect knows which room it connected to. Is there any information that you might want to pass to your Effect Event?</p>",files:[{file:"package.json hidden",lang:"json",code:`{
  "dependencies": {
    "react": "latest",
    "react-dom": "latest",
    "react-scripts": "latest",
    "toastify-js": "1.12.0"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test --env=jsdom",
    "eject": "react-scripts eject"
  }
}`},{file:"App.js",lang:"js",code:`import { useState, useEffect } from 'react';
import { useEffectEvent } from 'react';
import { createConnection, sendMessage } from './chat.js';
import { showNotification } from './notifications.js';

const serverUrl = 'https://localhost:1234';

function ChatRoom({ roomId, theme }) {
  const onConnected = useEffectEvent(() => {
    showNotification('Welcome to ' + roomId, theme);
  });

  useEffect(() => {
    const connection = createConnection(serverUrl, roomId);
    connection.on('connected', () => {
      setTimeout(() => {
        onConnected();
      }, 2000);
    });
    connection.connect();
    return () => connection.disconnect();
  }, [roomId]);

  return <h1>Welcome to the {roomId} room!</h1>
}

export default function App() {
  const [roomId, setRoomId] = useState('general');
  const [isDark, setIsDark] = useState(false);
  return (
    <>
      <label>
        Choose the chat room:{' '}
        <select
          value={roomId}
          onChange={e => setRoomId(e.target.value)}
        >
          <option value="general">general</option>
          <option value="travel">travel</option>
          <option value="music">music</option>
        </select>
      </label>
      <label>
        <input
          type="checkbox"
          checked={isDark}
          onChange={e => setIsDark(e.target.checked)}
        />
        Use dark theme
      </label>
      <hr />
      <ChatRoom
        roomId={roomId}
        theme={isDark ? 'dark' : 'light'}
      />
    </>
  );
}`},{file:"src/chat.js",lang:"js",code:`export function createConnection(serverUrl, roomId) {
  // A real implementation would actually connect to the server
  let connectedCallback;
  let timeout;
  return {
    connect() {
      timeout = setTimeout(() => {
        if (connectedCallback) {
          connectedCallback();
        }
      }, 100);
    },
    on(event, callback) {
      if (connectedCallback) {
        throw Error('Cannot add the handler twice.');
      }
      if (event !== 'connected') {
        throw Error('Only "connected" event is supported.');
      }
      connectedCallback = callback;
    },
    disconnect() {
      clearTimeout(timeout);
    }
  };
}`},{file:"src/notifications.js hidden",lang:"js",code:`import Toastify from 'toastify-js';
import 'toastify-js/src/toastify.css';

export function showNotification(message, theme) {
  Toastify({
    text: message,
    duration: 2000,
    gravity: 'top',
    position: 'right',
    style: {
      background: theme === 'dark' ? 'black' : 'white',
      color: theme === 'dark' ? 'white' : 'black',
    },
  }).showToast();
}`},{file:"styles.css",lang:"css",code:"label { display: block; margin-top: 10px; }"}],answer:`<p>Inside your Effect Event, <code>roomId</code> is the value <i>at the time Effect Event was called.</i></p><p>Your Effect Event is called with a two second delay. If you're quickly switching from the travel to the music room, by the time the travel room's notification shows, <code>roomId</code> is already <code>"music"</code>. This is why both notifications say "Welcome to music".</p><p>To fix the issue, instead of reading the <i>latest</i> <code>roomId</code> inside the Effect Event, make it a parameter of your Effect Event, like <code>connectedRoomId</code> below. Then pass <code>roomId</code> from your Effect by calling <code>onConnected(roomId)</code>:</p><p>The Effect that had <code>roomId</code> set to <code>"travel"</code> (so it connected to the <code>"travel"</code> room) will show the notification for <code>"travel"</code>. The Effect that had <code>roomId</code> set to <code>"music"</code> (so it connected to the <code>"music"</code> room) will show the notification for <code>"music"</code>. In other words, <code>connectedRoomId</code> comes from your Effect (which is reactive), while <code>theme</code> always uses the latest value.</p><p>To solve the additional challenge, save the notification timeout ID and clear it in the cleanup function of your Effect:</p><p>This ensures that already scheduled (but not yet displayed) notifications get cancelled when you change rooms.</p>`,answerFiles:[{file:"package.json hidden",lang:"json",code:`{
  "dependencies": {
    "react": "latest",
    "react-dom": "latest",
    "react-scripts": "latest",
    "toastify-js": "1.12.0"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test --env=jsdom",
    "eject": "react-scripts eject"
  }
}`},{file:"App.js",lang:"js",code:`import { useState, useEffect } from 'react';
import { useEffectEvent } from 'react';
import { createConnection, sendMessage } from './chat.js';
import { showNotification } from './notifications.js';

const serverUrl = 'https://localhost:1234';

function ChatRoom({ roomId, theme }) {
  const onConnected = useEffectEvent(connectedRoomId => {
    showNotification('Welcome to ' + connectedRoomId, theme);
  });

  useEffect(() => {
    const connection = createConnection(serverUrl, roomId);
    connection.on('connected', () => {
      setTimeout(() => {
        onConnected(roomId);
      }, 2000);
    });
    connection.connect();
    return () => connection.disconnect();
  }, [roomId]);

  return <h1>Welcome to the {roomId} room!</h1>
}

export default function App() {
  const [roomId, setRoomId] = useState('general');
  const [isDark, setIsDark] = useState(false);
  return (
    <>
      <label>
        Choose the chat room:{' '}
        <select
          value={roomId}
          onChange={e => setRoomId(e.target.value)}
        >
          <option value="general">general</option>
          <option value="travel">travel</option>
          <option value="music">music</option>
        </select>
      </label>
      <label>
        <input
          type="checkbox"
          checked={isDark}
          onChange={e => setIsDark(e.target.checked)}
        />
        Use dark theme
      </label>
      <hr />
      <ChatRoom
        roomId={roomId}
        theme={isDark ? 'dark' : 'light'}
      />
    </>
  );
}`},{file:"src/chat.js",lang:"js",code:`export function createConnection(serverUrl, roomId) {
  // A real implementation would actually connect to the server
  let connectedCallback;
  let timeout;
  return {
    connect() {
      timeout = setTimeout(() => {
        if (connectedCallback) {
          connectedCallback();
        }
      }, 100);
    },
    on(event, callback) {
      if (connectedCallback) {
        throw Error('Cannot add the handler twice.');
      }
      if (event !== 'connected') {
        throw Error('Only "connected" event is supported.');
      }
      connectedCallback = callback;
    },
    disconnect() {
      clearTimeout(timeout);
    }
  };
}`},{file:"src/notifications.js hidden",lang:"js",code:`import Toastify from 'toastify-js';
import 'toastify-js/src/toastify.css';

export function showNotification(message, theme) {
  Toastify({
    text: message,
    duration: 2000,
    gravity: 'top',
    position: 'right',
    style: {
      background: theme === 'dark' ? 'black' : 'white',
      color: theme === 'dark' ? 'white' : 'black',
    },
  }).showToast();
}`},{file:"styles.css",lang:"css",code:"label { display: block; margin-top: 10px; }"},{file:"package.json hidden",lang:"json",code:`{
  "dependencies": {
    "react": "latest",
    "react-dom": "latest",
    "react-scripts": "latest",
    "toastify-js": "1.12.0"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test --env=jsdom",
    "eject": "react-scripts eject"
  }
}`},{file:"App.js",lang:"js",code:`import { useState, useEffect } from 'react';
import { useEffectEvent } from 'react';
import { createConnection, sendMessage } from './chat.js';
import { showNotification } from './notifications.js';

const serverUrl = 'https://localhost:1234';

function ChatRoom({ roomId, theme }) {
  const onConnected = useEffectEvent(connectedRoomId => {
    showNotification('Welcome to ' + connectedRoomId, theme);
  });

  useEffect(() => {
    const connection = createConnection(serverUrl, roomId);
    let notificationTimeoutId;
    connection.on('connected', () => {
      notificationTimeoutId = setTimeout(() => {
        onConnected(roomId);
      }, 2000);
    });
    connection.connect();
    return () => {
      connection.disconnect();
      if (notificationTimeoutId !== undefined) {
        clearTimeout(notificationTimeoutId);
      }
    };
  }, [roomId]);

  return <h1>Welcome to the {roomId} room!</h1>
}

export default function App() {
  const [roomId, setRoomId] = useState('general');
  const [isDark, setIsDark] = useState(false);
  return (
    <>
      <label>
        Choose the chat room:{' '}
        <select
          value={roomId}
          onChange={e => setRoomId(e.target.value)}
        >
          <option value="general">general</option>
          <option value="travel">travel</option>
          <option value="music">music</option>
        </select>
      </label>
      <label>
        <input
          type="checkbox"
          checked={isDark}
          onChange={e => setIsDark(e.target.checked)}
        />
        Use dark theme
      </label>
      <hr />
      <ChatRoom
        roomId={roomId}
        theme={isDark ? 'dark' : 'light'}
      />
    </>
  );
}`},{file:"src/chat.js",lang:"js",code:`export function createConnection(serverUrl, roomId) {
  // A real implementation would actually connect to the server
  let connectedCallback;
  let timeout;
  return {
    connect() {
      timeout = setTimeout(() => {
        if (connectedCallback) {
          connectedCallback();
        }
      }, 100);
    },
    on(event, callback) {
      if (connectedCallback) {
        throw Error('Cannot add the handler twice.');
      }
      if (event !== 'connected') {
        throw Error('Only "connected" event is supported.');
      }
      connectedCallback = callback;
    },
    disconnect() {
      clearTimeout(timeout);
    }
  };
}`},{file:"src/notifications.js hidden",lang:"js",code:`import Toastify from 'toastify-js';
import 'toastify-js/src/toastify.css';

export function showNotification(message, theme) {
  Toastify({
    text: message,
    duration: 2000,
    gravity: 'top',
    position: 'right',
    style: {
      background: theme === 'dark' ? 'black' : 'white',
      color: theme === 'dark' ? 'white' : 'black',
    },
  }).showToast();
}`},{file:"styles.css",lang:"css",code:"label { display: block; margin-top: 10px; }"}]}]},"removing-effect-dependencies":{title:"Removing Effect Dependencies",chapter:"Escape Hatches",part:"LEARN REACT",url:"https://react.dev/learn/removing-effect-dependencies",challenges:[{n:1,title:"Fix a resetting interval",prompt:"<p>This Effect sets up an interval that ticks every second. You've noticed something strange happening: it seems like the interval gets destroyed and re-created every time it ticks. Fix the code so that the interval doesn't get constantly re-created.</p>",hint:"<p>It seems like this Effect's code depends on <code>count</code>. Is there some way to not need this dependency? There should be a way to update the <code>count</code> state based on its previous value without adding a dependency on that value.</p>",files:[{file:"App.js",lang:"js",code:`import { useState, useEffect } from 'react';

export default function Timer() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('✅ Creating an interval');
    const id = setInterval(() => {
      console.log('⏰ Interval tick');
      setCount(count + 1);
    }, 1000);
    return () => {
      console.log('❌ Clearing an interval');
      clearInterval(id);
    };
  }, [count]);

  return <h1>Counter: {count}</h1>
}`}],answer:`<p>You want to update the <code>count</code> state to be <code>count + 1</code> from inside the Effect. However, this makes your Effect depend on <code>count</code>, which changes with every tick, and that's why your interval gets re-created on every tick.</p><p>To solve this, use the <a href="/reference/react/useState#updating-state-based-on-the-previous-state" target="_blank" rel="noopener noreferrer">updater function</a> and write <code>setCount(c =&gt; c + 1)</code> instead of <code>setCount(count + 1)</code>:</p><p>Instead of reading <code>count</code> inside the Effect, you pass a <code>c =&gt; c + 1</code> instruction ("increment this number!") to React. React will apply it on the next render. And since you don't need to read the value of <code>count</code> inside your Effect anymore, you can keep your Effect's dependencies empty (<code>[]</code>). This prevents your Effect from re-creating the interval on every tick.</p>`,answerFiles:[{file:"App.js",lang:"js",code:`import { useState, useEffect } from 'react';

export default function Timer() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('✅ Creating an interval');
    const id = setInterval(() => {
      console.log('⏰ Interval tick');
      setCount(c => c + 1);
    }, 1000);
    return () => {
      console.log('❌ Clearing an interval');
      clearInterval(id);
    };
  }, []);

  return <h1>Counter: {count}</h1>
}`}]},{n:2,title:"Fix a retriggering animation",prompt:`<p>In this example, when you press "Show", a welcome message fades in. The animation takes a second. When you press "Remove", the welcome message immediately disappears. The logic for the fade-in animation is implemented in the <code>animation.js</code> file as plain JavaScript <a href="https://developer.mozilla.org/en-US/docs/Web/API/window/requestAnimationFrame" target="_blank" rel="noopener noreferrer">animation loop.</a> You don't need to change that logic. You can treat it as a third-party library. Your Effect creates an instance of <code>FadeInAnimation</code> for the DOM node, and then calls <code>start(duration)</code> or <code>stop()</code> to control the animation. The <code>duration</code> is controlled by a slider. Adjust the slider and see how the animation changes.</p><p>This code already works, but there is something you want to change. Currently, when you move the slider that controls the <code>duration</code> state variable, it retriggers the animation. Change the behavior so that the Effect does not "react" to the <code>duration</code> variable. When you press "Show", the Effect should use the current <code>duration</code> on the slider. However, moving the slider itself should not by itself retrigger the animation.</p>`,hint:"<p>Is there a line of code inside the Effect that should not be reactive? How can you move non-reactive code out of the Effect?</p>",files:[{file:"App.js",lang:"js",code:`import { useState, useEffect, useRef } from 'react';
import { useEffectEvent } from 'react';
import { FadeInAnimation } from './animation.js';

function Welcome({ duration }) {
  const ref = useRef(null);

  useEffect(() => {
    const animation = new FadeInAnimation(ref.current);
    animation.start(duration);
    return () => {
      animation.stop();
    };
  }, [duration]);

  return (
    <h1
      ref={ref}
      style={{
        opacity: 0,
        color: 'white',
        padding: 50,
        textAlign: 'center',
        fontSize: 50,
        backgroundImage: 'radial-gradient(circle, rgba(63,94,251,1) 0%, rgba(252,70,107,1) 100%)'
      }}
    >
      Welcome
    </h1>
  );
}

export default function App() {
  const [duration, setDuration] = useState(1000);
  const [show, setShow] = useState(false);

  return (
    <>
      <label>
        <input
          type="range"
          min="100"
          max="3000"
          value={duration}
          onChange={e => setDuration(Number(e.target.value))}
        />
        <br />
        Fade in duration: {duration} ms
      </label>
      <button onClick={() => setShow(!show)}>
        {show ? 'Remove' : 'Show'}
      </button>
      <hr />
      {show && <Welcome duration={duration} />}
    </>
  );
}`},{file:"src/animation.js",lang:"js",code:`export class FadeInAnimation {
  constructor(node) {
    this.node = node;
  }
  start(duration) {
    this.duration = duration;
    if (this.duration === 0) {
      // Jump to end immediately
      this.onProgress(1);
    } else {
      this.onProgress(0);
      // Start animating
      this.startTime = performance.now();
      this.frameId = requestAnimationFrame(() => this.onFrame());
    }
  }
  onFrame() {
    const timePassed = performance.now() - this.startTime;
    const progress = Math.min(timePassed / this.duration, 1);
    this.onProgress(progress);
    if (progress < 1) {
      // We still have more frames to paint
      this.frameId = requestAnimationFrame(() => this.onFrame());
    }
  }
  onProgress(progress) {
    this.node.style.opacity = progress;
  }
  stop() {
    cancelAnimationFrame(this.frameId);
    this.startTime = null;
    this.frameId = null;
    this.duration = 0;
  }
}`},{file:"styles.css",lang:"css",code:`label, button { display: block; margin-bottom: 20px; }
html, body { min-height: 300px; }`}],answer:`<p>Your Effect needs to read the latest value of <code>duration</code>, but you don't want it to "react" to changes in <code>duration</code>. You use <code>duration</code> to start the animation, but starting animation isn't reactive. Extract the non-reactive line of code into an Effect Event, and call that function from your Effect.</p><p>Effect Events like <code>onAppear</code> are not reactive, so you can read <code>duration</code> inside without retriggering the animation.</p>`,answerFiles:[{file:"App.js",lang:"js",code:`import { useState, useEffect, useRef } from 'react';
import { FadeInAnimation } from './animation.js';
import { useEffectEvent } from 'react';

function Welcome({ duration }) {
  const ref = useRef(null);

  const onAppear = useEffectEvent(animation => {
    animation.start(duration);
  });

  useEffect(() => {
    const animation = new FadeInAnimation(ref.current);
    onAppear(animation);
    return () => {
      animation.stop();
    };
  }, []);

  return (
    <h1
      ref={ref}
      style={{
        opacity: 0,
        color: 'white',
        padding: 50,
        textAlign: 'center',
        fontSize: 50,
        backgroundImage: 'radial-gradient(circle, rgba(63,94,251,1) 0%, rgba(252,70,107,1) 100%)'
      }}
    >
      Welcome
    </h1>
  );
}

export default function App() {
  const [duration, setDuration] = useState(1000);
  const [show, setShow] = useState(false);

  return (
    <>
      <label>
        <input
          type="range"
          min="100"
          max="3000"
          value={duration}
          onChange={e => setDuration(Number(e.target.value))}
        />
        <br />
        Fade in duration: {duration} ms
      </label>
      <button onClick={() => setShow(!show)}>
        {show ? 'Remove' : 'Show'}
      </button>
      <hr />
      {show && <Welcome duration={duration} />}
    </>
  );
}`},{file:"src/animation.js",lang:"js",code:`export class FadeInAnimation {
  constructor(node) {
    this.node = node;
  }
  start(duration) {
    this.duration = duration;
    this.onProgress(0);
    this.startTime = performance.now();
    this.frameId = requestAnimationFrame(() => this.onFrame());
  }
  onFrame() {
    const timePassed = performance.now() - this.startTime;
    const progress = Math.min(timePassed / this.duration, 1);
    this.onProgress(progress);
    if (progress < 1) {
      // We still have more frames to paint
      this.frameId = requestAnimationFrame(() => this.onFrame());
    }
  }
  onProgress(progress) {
    this.node.style.opacity = progress;
  }
  stop() {
    cancelAnimationFrame(this.frameId);
    this.startTime = null;
    this.frameId = null;
    this.duration = 0;
  }
}`},{file:"styles.css",lang:"css",code:`label, button { display: block; margin-bottom: 20px; }
html, body { min-height: 300px; }`}]},{n:3,title:"Fix a reconnecting chat",prompt:`<p>In this example, every time you press "Toggle theme", the chat re-connects. Why does this happen? Fix the mistake so that the chat re-connects only when you edit the Server URL or choose a different chat room.</p><p>Treat <code>chat.js</code> as an external third-party library: you can consult it to check its API, but don't edit it.</p>`,hint:"<p>There's more than one way to fix this, but ultimately you want to avoid having an object as your dependency.</p>",files:[{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import ChatRoom from './ChatRoom.js';

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [roomId, setRoomId] = useState('general');
  const [serverUrl, setServerUrl] = useState('https://localhost:1234');

  const options = {
    serverUrl: serverUrl,
    roomId: roomId
  };

  return (
    <div className={isDark ? 'dark' : 'light'}>
      <button onClick={() => setIsDark(!isDark)}>
        Toggle theme
      </button>
      <label>
        Server URL:{' '}
        <input
          value={serverUrl}
          onChange={e => setServerUrl(e.target.value)}
        />
      </label>
      <label>
        Choose the chat room:{' '}
        <select
          value={roomId}
          onChange={e => setRoomId(e.target.value)}
        >
          <option value="general">general</option>
          <option value="travel">travel</option>
          <option value="music">music</option>
        </select>
      </label>
      <hr />
      <ChatRoom options={options} />
    </div>
  );
}`},{file:"src/ChatRoom.js active",lang:"js",code:`import { useEffect } from 'react';
import { createConnection } from './chat.js';

export default function ChatRoom({ options }) {
  useEffect(() => {
    const connection = createConnection(options);
    connection.connect();
    return () => connection.disconnect();
  }, [options]);

  return <h1>Welcome to the {options.roomId} room!</h1>;
}`},{file:"src/chat.js",lang:"js",code:`export function createConnection({ serverUrl, roomId }) {
  // A real implementation would actually connect to the server
  if (typeof serverUrl !== 'string') {
    throw Error('Expected serverUrl to be a string. Received: ' + serverUrl);
  }
  if (typeof roomId !== 'string') {
    throw Error('Expected roomId to be a string. Received: ' + roomId);
  }
  return {
    connect() {
      console.log('✅ Connecting to "' + roomId + '" room at ' + serverUrl + '...');
    },
    disconnect() {
      console.log('❌ Disconnected from "' + roomId + '" room at ' + serverUrl);
    }
  };
}`},{file:"styles.css",lang:"css",code:`label, button { display: block; margin-bottom: 5px; }
.dark { background: #222; color: #eee; }`}],answer:"<p>Your Effect is re-running because it depends on the <code>options</code> object. Objects can be re-created unintentionally, you should try to avoid them as dependencies of your Effects whenever possible.</p><p>The least invasive fix is to read <code>roomId</code> and <code>serverUrl</code> right outside the Effect, and then make the Effect depend on those primitive values (which can't change unintentionally). Inside the Effect, create an object and pass it to <code>createConnection</code>:</p><p>It would be even better to replace the object <code>options</code> prop with the more specific <code>roomId</code> and <code>serverUrl</code> props:</p><p>Sticking to primitive props where possible makes it easier to optimize your components later.</p>",answerFiles:[{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import ChatRoom from './ChatRoom.js';

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [roomId, setRoomId] = useState('general');
  const [serverUrl, setServerUrl] = useState('https://localhost:1234');

  const options = {
    serverUrl: serverUrl,
    roomId: roomId
  };

  return (
    <div className={isDark ? 'dark' : 'light'}>
      <button onClick={() => setIsDark(!isDark)}>
        Toggle theme
      </button>
      <label>
        Server URL:{' '}
        <input
          value={serverUrl}
          onChange={e => setServerUrl(e.target.value)}
        />
      </label>
      <label>
        Choose the chat room:{' '}
        <select
          value={roomId}
          onChange={e => setRoomId(e.target.value)}
        >
          <option value="general">general</option>
          <option value="travel">travel</option>
          <option value="music">music</option>
        </select>
      </label>
      <hr />
      <ChatRoom options={options} />
    </div>
  );
}`},{file:"src/ChatRoom.js active",lang:"js",code:`import { useEffect } from 'react';
import { createConnection } from './chat.js';

export default function ChatRoom({ options }) {
  const { roomId, serverUrl } = options;
  useEffect(() => {
    const connection = createConnection({
      roomId: roomId,
      serverUrl: serverUrl
    });
    connection.connect();
    return () => connection.disconnect();
  }, [roomId, serverUrl]);

  return <h1>Welcome to the {options.roomId} room!</h1>;
}`},{file:"src/chat.js",lang:"js",code:`export function createConnection({ serverUrl, roomId }) {
  // A real implementation would actually connect to the server
  if (typeof serverUrl !== 'string') {
    throw Error('Expected serverUrl to be a string. Received: ' + serverUrl);
  }
  if (typeof roomId !== 'string') {
    throw Error('Expected roomId to be a string. Received: ' + roomId);
  }
  return {
    connect() {
      console.log('✅ Connecting to "' + roomId + '" room at ' + serverUrl + '...');
    },
    disconnect() {
      console.log('❌ Disconnected from "' + roomId + '" room at ' + serverUrl);
    }
  };
}`},{file:"styles.css",lang:"css",code:`label, button { display: block; margin-bottom: 5px; }
.dark { background: #222; color: #eee; }`},{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import ChatRoom from './ChatRoom.js';

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [roomId, setRoomId] = useState('general');
  const [serverUrl, setServerUrl] = useState('https://localhost:1234');

  return (
    <div className={isDark ? 'dark' : 'light'}>
      <button onClick={() => setIsDark(!isDark)}>
        Toggle theme
      </button>
      <label>
        Server URL:{' '}
        <input
          value={serverUrl}
          onChange={e => setServerUrl(e.target.value)}
        />
      </label>
      <label>
        Choose the chat room:{' '}
        <select
          value={roomId}
          onChange={e => setRoomId(e.target.value)}
        >
          <option value="general">general</option>
          <option value="travel">travel</option>
          <option value="music">music</option>
        </select>
      </label>
      <hr />
      <ChatRoom
        roomId={roomId}
        serverUrl={serverUrl}
      />
    </div>
  );
}`},{file:"src/ChatRoom.js active",lang:"js",code:`import { useState, useEffect } from 'react';
import { createConnection } from './chat.js';

export default function ChatRoom({ roomId, serverUrl }) {
  useEffect(() => {
    const connection = createConnection({
      roomId: roomId,
      serverUrl: serverUrl
    });
    connection.connect();
    return () => connection.disconnect();
  }, [roomId, serverUrl]);

  return <h1>Welcome to the {roomId} room!</h1>;
}`},{file:"src/chat.js",lang:"js",code:`export function createConnection({ serverUrl, roomId }) {
  // A real implementation would actually connect to the server
  if (typeof serverUrl !== 'string') {
    throw Error('Expected serverUrl to be a string. Received: ' + serverUrl);
  }
  if (typeof roomId !== 'string') {
    throw Error('Expected roomId to be a string. Received: ' + roomId);
  }
  return {
    connect() {
      console.log('✅ Connecting to "' + roomId + '" room at ' + serverUrl + '...');
    },
    disconnect() {
      console.log('❌ Disconnected from "' + roomId + '" room at ' + serverUrl);
    }
  };
}`},{file:"styles.css",lang:"css",code:`label, button { display: block; margin-bottom: 5px; }
.dark { background: #222; color: #eee; }`}]},{n:4,title:"Fix a reconnecting chat, again",prompt:"<p>This example connects to the chat either with or without encryption. Toggle the checkbox and notice the different messages in the console when the encryption is on and off. Try changing the room. Then, try toggling the theme. When you're connected to a chat room, you will receive new messages every few seconds. Verify that their color matches the theme you've picked.</p><p>In this example, the chat re-connects every time you try to change the theme. Fix this. After the fix, changing the theme should not re-connect the chat, but toggling encryption settings or changing the room should re-connect.</p><p>Don't change any code in <code>chat.js</code>. Other than that, you can change any code as long as it results in the same behavior. For example, you may find it helpful to change which props are being passed down.</p>",hint:`<p>You're passing down two functions: <code>onMessage</code> and <code>createConnection</code>. Both of them are created from scratch every time <code>App</code> re-renders. They are considered to be new values every time, which is why they re-trigger your Effect.</p><p>One of these functions is an event handler. Do you know some way to call an event handler an Effect without "reacting" to the new values of the event handler function? That would come in handy!</p><p>Another of these functions only exists to pass some state to an imported API method. Is this function really necessary? What is the essential information that's being passed down? You might need to move some imports from <code>App.js</code> to <code>ChatRoom.js</code>.</p>`,files:[{file:"package.json hidden",lang:"json",code:`{
  "dependencies": {
    "react": "latest",
    "react-dom": "latest",
    "react-scripts": "latest",
    "toastify-js": "1.12.0"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test --env=jsdom",
    "eject": "react-scripts eject"
  }
}`},{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import ChatRoom from './ChatRoom.js';
import {
  createEncryptedConnection,
  createUnencryptedConnection,
} from './chat.js';
import { showNotification } from './notifications.js';

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [roomId, setRoomId] = useState('general');
  const [isEncrypted, setIsEncrypted] = useState(false);

  return (
    <>
      <label>
        <input
          type="checkbox"
          checked={isDark}
          onChange={e => setIsDark(e.target.checked)}
        />
        Use dark theme
      </label>
      <label>
        <input
          type="checkbox"
          checked={isEncrypted}
          onChange={e => setIsEncrypted(e.target.checked)}
        />
        Enable encryption
      </label>
      <label>
        Choose the chat room:{' '}
        <select
          value={roomId}
          onChange={e => setRoomId(e.target.value)}
        >
          <option value="general">general</option>
          <option value="travel">travel</option>
          <option value="music">music</option>
        </select>
      </label>
      <hr />
      <ChatRoom
        roomId={roomId}
        onMessage={msg => {
          showNotification('New message: ' + msg, isDark ? 'dark' : 'light');
        }}
        createConnection={() => {
          const options = {
            serverUrl: 'https://localhost:1234',
            roomId: roomId
          };
          if (isEncrypted) {
            return createEncryptedConnection(options);
          } else {
            return createUnencryptedConnection(options);
          }
        }}
      />
    </>
  );
}`},{file:"src/ChatRoom.js active",lang:"js",code:`import { useState, useEffect } from 'react';
import { useEffectEvent } from 'react';

export default function ChatRoom({ roomId, createConnection, onMessage }) {
  useEffect(() => {
    const connection = createConnection();
    connection.on('message', (msg) => onMessage(msg));
    connection.connect();
    return () => connection.disconnect();
  }, [createConnection, onMessage]);

  return <h1>Welcome to the {roomId} room!</h1>;
}`},{file:"src/chat.js",lang:"js",code:`export function createEncryptedConnection({ serverUrl, roomId }) {
  // A real implementation would actually connect to the server
  if (typeof serverUrl !== 'string') {
    throw Error('Expected serverUrl to be a string. Received: ' + serverUrl);
  }
  if (typeof roomId !== 'string') {
    throw Error('Expected roomId to be a string. Received: ' + roomId);
  }
  let intervalId;
  let messageCallback;
  return {
    connect() {
      console.log('✅ 🔐 Connecting to "' + roomId + '" room... (encrypted)');
      clearInterval(intervalId);
      intervalId = setInterval(() => {
        if (messageCallback) {
          if (Math.random() > 0.5) {
            messageCallback('hey')
          } else {
            messageCallback('lol');
          }
        }
      }, 3000);
    },
    disconnect() {
      clearInterval(intervalId);
      messageCallback = null;
      console.log('❌ 🔐 Disconnected from "' + roomId + '" room (encrypted)');
    },
    on(event, callback) {
      if (messageCallback) {
        throw Error('Cannot add the handler twice.');
      }
      if (event !== 'message') {
        throw Error('Only "message" event is supported.');
      }
      messageCallback = callback;
    },
  };
}

export function createUnencryptedConnection({ serverUrl, roomId }) {
  // A real implementation would actually connect to the server
  if (typeof serverUrl !== 'string') {
    throw Error('Expected serverUrl to be a string. Received: ' + serverUrl);
  }
  if (typeof roomId !== 'string') {
    throw Error('Expected roomId to be a string. Received: ' + roomId);
  }
  let intervalId;
  let messageCallback;
  return {
    connect() {
      console.log('✅ Connecting to "' + roomId + '" room (unencrypted)...');
      clearInterval(intervalId);
      intervalId = setInterval(() => {
        if (messageCallback) {
          if (Math.random() > 0.5) {
            messageCallback('hey')
          } else {
            messageCallback('lol');
          }
        }
      }, 3000);
    },
    disconnect() {
      clearInterval(intervalId);
      messageCallback = null;
      console.log('❌ Disconnected from "' + roomId + '" room (unencrypted)');
    },
    on(event, callback) {
      if (messageCallback) {
        throw Error('Cannot add the handler twice.');
      }
      if (event !== 'message') {
        throw Error('Only "message" event is supported.');
      }
      messageCallback = callback;
    },
  };
}`},{file:"src/notifications.js",lang:"js",code:`import Toastify from 'toastify-js';
import 'toastify-js/src/toastify.css';

export function showNotification(message, theme) {
  Toastify({
    text: message,
    duration: 2000,
    gravity: 'top',
    position: 'right',
    style: {
      background: theme === 'dark' ? 'black' : 'white',
      color: theme === 'dark' ? 'white' : 'black',
    },
  }).showToast();
}`},{file:"styles.css",lang:"css",code:"label, button { display: block; margin-bottom: 5px; }"}],answer:`<p>There's more than one correct way to solve this, but here is one possible solution.</p><p>In the original example, toggling the theme caused different <code>onMessage</code> and <code>createConnection</code> functions to be created and passed down. Since the Effect depended on these functions, the chat would re-connect every time you toggle the theme.</p><p>To fix the problem with <code>onMessage</code>, you needed to wrap it into an Effect Event:</p><pre class="chpre" data-lang="js"><code>export default function ChatRoom({ roomId, createConnection, onMessage }) {
  const onReceiveMessage = useEffectEvent(onMessage);

  useEffect(() =&gt; {
    const connection = createConnection();
    connection.on('message', (msg) =&gt; onReceiveMessage(msg));
    // ...</code></pre><p>Unlike the <code>onMessage</code> prop, the <code>onReceiveMessage</code> Effect Event is not reactive. This is why it doesn't need to be a dependency of your Effect. As a result, changes to <code>onMessage</code> won't cause the chat to re-connect.</p><p>You can't do the same with <code>createConnection</code> because it <i>should</i> be reactive. You <i>want</i> the Effect to re-trigger if the user switches between an encrypted and an unencryption connection, or if the user switches the current room. However, because <code>createConnection</code> is a function, you can't check whether the information it reads has <i>actually</i> changed or not. To solve this, instead of passing <code>createConnection</code> down from the <code>App</code> component, pass the raw <code>roomId</code> and <code>isEncrypted</code> values:</p><pre class="chpre" data-lang="js"><code>      &lt;ChatRoom
        roomId={roomId}
        isEncrypted={isEncrypted}
        onMessage={msg =&gt; {
          showNotification('New message: ' + msg, isDark ? 'dark' : 'light');
        }}
      /&gt;</code></pre><p>Now you can move the <code>createConnection</code> function <i>inside</i> the Effect instead of passing it down from the <code>App</code>:</p><pre class="chpre" data-lang="js"><code>import {
  createEncryptedConnection,
  createUnencryptedConnection,
} from './chat.js';

export default function ChatRoom({ roomId, isEncrypted, onMessage }) {
  const onReceiveMessage = useEffectEvent(onMessage);

  useEffect(() =&gt; {
    function createConnection() {
      const options = {
        serverUrl: 'https://localhost:1234',
        roomId: roomId
      };
      if (isEncrypted) {
        return createEncryptedConnection(options);
      } else {
        return createUnencryptedConnection(options);
      }
    }
    // ...</code></pre><p>After these two changes, your Effect no longer depends on any function values:</p><pre class="chpre" data-lang="js"><code>export default function ChatRoom({ roomId, isEncrypted, onMessage }) { // Reactive values
  const onReceiveMessage = useEffectEvent(onMessage); // Not reactive

  useEffect(() =&gt; {
    function createConnection() {
      const options = {
        serverUrl: 'https://localhost:1234',
        roomId: roomId // Reading a reactive value
      };
      if (isEncrypted) { // Reading a reactive value
        return createEncryptedConnection(options);
      } else {
        return createUnencryptedConnection(options);
      }
    }

    const connection = createConnection();
    connection.on('message', (msg) =&gt; onReceiveMessage(msg));
    connection.connect();
    return () =&gt; connection.disconnect();
  }, [roomId, isEncrypted]); // ✅ All dependencies declared</code></pre><p>As a result, the chat re-connects only when something meaningful (<code>roomId</code> or <code>isEncrypted</code>) changes:</p>`,answerFiles:[{file:"package.json hidden",lang:"json",code:`{
  "dependencies": {
    "react": "latest",
    "react-dom": "latest",
    "react-scripts": "latest",
    "toastify-js": "1.12.0"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test --env=jsdom",
    "eject": "react-scripts eject"
  }
}`},{file:"src/App.js",lang:"js",code:`import { useState } from 'react';
import ChatRoom from './ChatRoom.js';

import { showNotification } from './notifications.js';

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [roomId, setRoomId] = useState('general');
  const [isEncrypted, setIsEncrypted] = useState(false);

  return (
    <>
      <label>
        <input
          type="checkbox"
          checked={isDark}
          onChange={e => setIsDark(e.target.checked)}
        />
        Use dark theme
      </label>
      <label>
        <input
          type="checkbox"
          checked={isEncrypted}
          onChange={e => setIsEncrypted(e.target.checked)}
        />
        Enable encryption
      </label>
      <label>
        Choose the chat room:{' '}
        <select
          value={roomId}
          onChange={e => setRoomId(e.target.value)}
        >
          <option value="general">general</option>
          <option value="travel">travel</option>
          <option value="music">music</option>
        </select>
      </label>
      <hr />
      <ChatRoom
        roomId={roomId}
        isEncrypted={isEncrypted}
        onMessage={msg => {
          showNotification('New message: ' + msg, isDark ? 'dark' : 'light');
        }}
      />
    </>
  );
}`},{file:"src/ChatRoom.js active",lang:"js",code:`import { useState, useEffect } from 'react';
import { useEffectEvent } from 'react';
import {
  createEncryptedConnection,
  createUnencryptedConnection,
} from './chat.js';

export default function ChatRoom({ roomId, isEncrypted, onMessage }) {
  const onReceiveMessage = useEffectEvent(onMessage);

  useEffect(() => {
    function createConnection() {
      const options = {
        serverUrl: 'https://localhost:1234',
        roomId: roomId
      };
      if (isEncrypted) {
        return createEncryptedConnection(options);
      } else {
        return createUnencryptedConnection(options);
      }
    }

    const connection = createConnection();
    connection.on('message', (msg) => onReceiveMessage(msg));
    connection.connect();
    return () => connection.disconnect();
  }, [roomId, isEncrypted]);

  return <h1>Welcome to the {roomId} room!</h1>;
}`},{file:"src/chat.js",lang:"js",code:`export function createEncryptedConnection({ serverUrl, roomId }) {
  // A real implementation would actually connect to the server
  if (typeof serverUrl !== 'string') {
    throw Error('Expected serverUrl to be a string. Received: ' + serverUrl);
  }
  if (typeof roomId !== 'string') {
    throw Error('Expected roomId to be a string. Received: ' + roomId);
  }
  let intervalId;
  let messageCallback;
  return {
    connect() {
      console.log('✅ 🔐 Connecting to "' + roomId + '" room... (encrypted)');
      clearInterval(intervalId);
      intervalId = setInterval(() => {
        if (messageCallback) {
          if (Math.random() > 0.5) {
            messageCallback('hey')
          } else {
            messageCallback('lol');
          }
        }
      }, 3000);
    },
    disconnect() {
      clearInterval(intervalId);
      messageCallback = null;
      console.log('❌ 🔐 Disconnected from "' + roomId + '" room (encrypted)');
    },
    on(event, callback) {
      if (messageCallback) {
        throw Error('Cannot add the handler twice.');
      }
      if (event !== 'message') {
        throw Error('Only "message" event is supported.');
      }
      messageCallback = callback;
    },
  };
}

export function createUnencryptedConnection({ serverUrl, roomId }) {
  // A real implementation would actually connect to the server
  if (typeof serverUrl !== 'string') {
    throw Error('Expected serverUrl to be a string. Received: ' + serverUrl);
  }
  if (typeof roomId !== 'string') {
    throw Error('Expected roomId to be a string. Received: ' + roomId);
  }
  let intervalId;
  let messageCallback;
  return {
    connect() {
      console.log('✅ Connecting to "' + roomId + '" room (unencrypted)...');
      clearInterval(intervalId);
      intervalId = setInterval(() => {
        if (messageCallback) {
          if (Math.random() > 0.5) {
            messageCallback('hey')
          } else {
            messageCallback('lol');
          }
        }
      }, 3000);
    },
    disconnect() {
      clearInterval(intervalId);
      messageCallback = null;
      console.log('❌ Disconnected from "' + roomId + '" room (unencrypted)');
    },
    on(event, callback) {
      if (messageCallback) {
        throw Error('Cannot add the handler twice.');
      }
      if (event !== 'message') {
        throw Error('Only "message" event is supported.');
      }
      messageCallback = callback;
    },
  };
}`},{file:"src/notifications.js",lang:"js",code:`import Toastify from 'toastify-js';
import 'toastify-js/src/toastify.css';

export function showNotification(message, theme) {
  Toastify({
    text: message,
    duration: 2000,
    gravity: 'top',
    position: 'right',
    style: {
      background: theme === 'dark' ? 'black' : 'white',
      color: theme === 'dark' ? 'white' : 'black',
    },
  }).showToast();
}`},{file:"styles.css",lang:"css",code:"label, button { display: block; margin-bottom: 5px; }"}]}]},"reusing-logic-with-custom-hooks":{title:"Reusing Logic with Custom Hooks",chapter:"Escape Hatches",part:"LEARN REACT",url:"https://react.dev/learn/reusing-logic-with-custom-hooks",challenges:[{n:1,title:"Extract a useCounter Hook",prompt:`<p>This component uses a state variable and an Effect to display a number that increments every second. Extract this logic into a custom Hook called <code>useCounter</code>. Your goal is to make the <code>Counter</code> component implementation look exactly like this:</p><pre class="chpre" data-lang="js"><code>export default function Counter() {
  const count = useCounter();
  return &lt;h1&gt;Seconds passed: {count}&lt;/h1&gt;;
}</code></pre><p>You'll need to write your custom Hook in <code>useCounter.js</code> and import it into the <code>App.js</code> file.</p>`,hint:"",files:[{file:"App.js",lang:"js",code:`import { useState, useEffect } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setCount(c => c + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return <h1>Seconds passed: {count}</h1>;
}`},{file:"src/useCounter.js",lang:"js",code:"// Write your custom Hook in this file!"}],answer:"<p>Your code should look like this:</p><p>Notice that <code>App.js</code> doesn't need to import <code>useState</code> or <code>useEffect</code> anymore.</p>",answerFiles:[{file:"App.js",lang:"js",code:`import { useCounter } from './useCounter.js';

export default function Counter() {
  const count = useCounter();
  return <h1>Seconds passed: {count}</h1>;
}`},{file:"src/useCounter.js",lang:"js",code:`import { useState, useEffect } from 'react';

export function useCounter() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setCount(c => c + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return count;
}`}]},{n:2,title:"Make the counter delay configurable",prompt:"<p>In this example, there is a <code>delay</code> state variable controlled by a slider, but its value is not used. Pass the <code>delay</code> value to your custom <code>useCounter</code> Hook, and change the <code>useCounter</code> Hook to use the passed <code>delay</code> instead of hardcoding <code>1000</code> ms.</p>",hint:"",files:[{file:"App.js",lang:"js",code:`import { useState } from 'react';
import { useCounter } from './useCounter.js';

export default function Counter() {
  const [delay, setDelay] = useState(1000);
  const count = useCounter();
  return (
    <>
      <label>
        Tick duration: {delay} ms
        <br />
        <input
          type="range"
          value={delay}
          min="10"
          max="2000"
          onChange={e => setDelay(Number(e.target.value))}
        />
      </label>
      <hr />
      <h1>Ticks: {count}</h1>
    </>
  );
}`},{file:"src/useCounter.js",lang:"js",code:`import { useState, useEffect } from 'react';

export function useCounter() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setCount(c => c + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return count;
}`}],answer:"<p>Pass the <code>delay</code> to your Hook with <code>useCounter(delay)</code>. Then, inside the Hook, use <code>delay</code> instead of the hardcoded <code>1000</code> value. You'll need to add <code>delay</code> to your Effect's dependencies. This ensures that a change in <code>delay</code> will reset the interval.</p>",answerFiles:[{file:"App.js",lang:"js",code:`import { useState } from 'react';
import { useCounter } from './useCounter.js';

export default function Counter() {
  const [delay, setDelay] = useState(1000);
  const count = useCounter(delay);
  return (
    <>
      <label>
        Tick duration: {delay} ms
        <br />
        <input
          type="range"
          value={delay}
          min="10"
          max="2000"
          onChange={e => setDelay(Number(e.target.value))}
        />
      </label>
      <hr />
      <h1>Ticks: {count}</h1>
    </>
  );
}`},{file:"src/useCounter.js",lang:"js",code:`import { useState, useEffect } from 'react';

export function useCounter(delay) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setCount(c => c + 1);
    }, delay);
    return () => clearInterval(id);
  }, [delay]);
  return count;
}`}]},{n:3,title:"Extract useInterval out of useCounter",prompt:`<p>Currently, your <code>useCounter</code> Hook does two things. It sets up an interval, and it also increments a state variable on every interval tick. Split out the logic that sets up the interval into a separate Hook called <code>useInterval</code>. It should take two arguments: the <code>onTick</code> callback, and the <code>delay</code>. After this change, your <code>useCounter</code> implementation should look like this:</p><pre class="chpre" data-lang="js"><code>export function useCounter(delay) {
  const [count, setCount] = useState(0);
  useInterval(() =&gt; {
    setCount(c =&gt; c + 1);
  }, delay);
  return count;
}</code></pre><p>Write <code>useInterval</code> in the <code>useInterval.js</code> file and import it into the <code>useCounter.js</code> file.</p>`,hint:"",files:[{file:"App.js",lang:"js",code:`import { useCounter } from './useCounter.js';

export default function Counter() {
  const count = useCounter(1000);
  return <h1>Seconds passed: {count}</h1>;
}`},{file:"src/useCounter.js",lang:"js",code:`import { useState, useEffect } from 'react';

export function useCounter(delay) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setCount(c => c + 1);
    }, delay);
    return () => clearInterval(id);
  }, [delay]);
  return count;
}`},{file:"src/useInterval.js",lang:"js",code:"// Write your Hook here!"}],answer:"<p>The logic inside <code>useInterval</code> should set up and clear the interval. It doesn't need to do anything else.</p><p>Note that there is a bit of a problem with this solution, which you'll solve in the next challenge.</p>",answerFiles:[{file:"App.js",lang:"js",code:`import { useCounter } from './useCounter.js';

export default function Counter() {
  const count = useCounter(1000);
  return <h1>Seconds passed: {count}</h1>;
}`},{file:"src/useCounter.js",lang:"js",code:`import { useState } from 'react';
import { useInterval } from './useInterval.js';

export function useCounter(delay) {
  const [count, setCount] = useState(0);
  useInterval(() => {
    setCount(c => c + 1);
  }, delay);
  return count;
}`},{file:"src/useInterval.js active",lang:"js",code:`import { useEffect } from 'react';

export function useInterval(onTick, delay) {
  useEffect(() => {
    const id = setInterval(onTick, delay);
    return () => clearInterval(id);
  }, [onTick, delay]);
}`}]},{n:4,title:"Fix a resetting interval",prompt:`<p>In this example, there are <i>two</i> separate intervals.</p><p>The <code>App</code> component calls <code>useCounter</code>, which calls <code>useInterval</code> to update the counter every second. But the <code>App</code> component <i>also</i> calls <code>useInterval</code> to randomly update the page background color every two seconds.</p><p>For some reason, the callback that updates the page background never runs. Add some logs inside <code>useInterval</code>:</p><pre class="chpre" data-lang="js"><code>  useEffect(() =&gt; {
    console.log('✅ Setting up an interval with delay ', delay)
    const id = setInterval(onTick, delay);
    return () =&gt; {
      console.log('❌ Clearing an interval with delay ', delay)
      clearInterval(id);
    };
  }, [onTick, delay]);</code></pre><p>Do the logs match what you expect to happen? If some of your Effects seem to re-synchronize unnecessarily, can you guess which dependency is causing that to happen? Is there some way to <a href="/learn/removing-effect-dependencies" target="_blank" rel="noopener noreferrer">remove that dependency</a> from your Effect?</p><p>After you fix the issue, you should expect the page background to update every two seconds.</p>`,hint:"<p>It looks like your <code>useInterval</code> Hook accepts an event listener as an argument. Can you think of some way to wrap that event listener so that it doesn't need to be a dependency of your Effect?</p>",files:[{file:"App.js",lang:"js",code:`import { useCounter } from './useCounter.js';
import { useInterval } from './useInterval.js';

export default function Counter() {
  const count = useCounter(1000);

  useInterval(() => {
    const randomColor = \`hsla(\${Math.random() * 360}, 100%, 50%, 0.2)\`;
    document.body.style.backgroundColor = randomColor;
  }, 2000);

  return <h1>Seconds passed: {count}</h1>;
}`},{file:"src/useCounter.js",lang:"js",code:`import { useState } from 'react';
import { useInterval } from './useInterval.js';

export function useCounter(delay) {
  const [count, setCount] = useState(0);
  useInterval(() => {
    setCount(c => c + 1);
  }, delay);
  return count;
}`},{file:"src/useInterval.js",lang:"js",code:`import { useEffect } from 'react';
import { useEffectEvent } from 'react';

export function useInterval(onTick, delay) {
  useEffect(() => {
    const id = setInterval(onTick, delay);
    return () => {
      clearInterval(id);
    };
  }, [onTick, delay]);
}`}],answer:`<p>Inside <code>useInterval</code>, wrap the tick callback into an Effect Event, as you did <a href="/learn/reusing-logic-with-custom-hooks#passing-event-handlers-to-custom-hooks" target="_blank" rel="noopener noreferrer">earlier on this page.</a></p><p>This will allow you to omit <code>onTick</code> from dependencies of your Effect. The Effect won't re-synchronize on every re-render of the component, so the page background color change interval won't get reset every second before it has a chance to fire.</p><p>With this change, both intervals work as expected and don't interfere with each other:</p>`,answerFiles:[{file:"App.js",lang:"js",code:`import { useCounter } from './useCounter.js';
import { useInterval } from './useInterval.js';

export default function Counter() {
  const count = useCounter(1000);

  useInterval(() => {
    const randomColor = \`hsla(\${Math.random() * 360}, 100%, 50%, 0.2)\`;
    document.body.style.backgroundColor = randomColor;
  }, 2000);

  return <h1>Seconds passed: {count}</h1>;
}`},{file:"src/useCounter.js",lang:"js",code:`import { useState } from 'react';
import { useInterval } from './useInterval.js';

export function useCounter(delay) {
  const [count, setCount] = useState(0);
  useInterval(() => {
    setCount(c => c + 1);
  }, delay);
  return count;
}`},{file:"src/useInterval.js active",lang:"js",code:`import { useEffect } from 'react';
import { useEffectEvent } from 'react';

export function useInterval(callback, delay) {
  const onTick = useEffectEvent(callback);
  useEffect(() => {
    const id = setInterval(onTick, delay);
    return () => clearInterval(id);
  }, [delay]);
}`}]},{n:5,title:"Implement a staggering movement",prompt:`<p>In this example, the <code>usePointerPosition()</code> Hook tracks the current pointer position. Try moving your cursor or your finger over the preview area and see the red dot follow your movement. Its position is saved in the <code>pos1</code> variable.</p><p>In fact, there are five (!) different red dots being rendered. You don't see them because currently they all appear at the same position. This is what you need to fix. What you want to implement instead is a "staggered" movement: each dot should "follow" the previous dot's path. For example, if you quickly move your cursor, the first dot should follow it immediately, the second dot should follow the first dot with a small delay, the third dot should follow the second dot, and so on.</p><p>You need to implement the <code>useDelayedValue</code> custom Hook. Its current implementation returns the <code>value</code> provided to it. Instead, you want to return the value back from <code>delay</code> milliseconds ago. You might need some state and an Effect to do this.</p><p>After you implement <code>useDelayedValue</code>, you should see the dots move following one another.</p>`,hint:"<p>You'll need to store the <code>delayedValue</code> as a state variable inside your custom Hook. When the <code>value</code> changes, you'll want to run an Effect. This Effect should update <code>delayedValue</code> after the <code>delay</code>. You might find it helpful to call <code>setTimeout</code>.</p><p>Does this Effect need cleanup? Why or why not?</p>",files:[{file:"App.js",lang:"js",code:`import { usePointerPosition } from './usePointerPosition.js';

function useDelayedValue(value, delay) {
  // TODO: Implement this Hook
  return value;
}

export default function Canvas() {
  const pos1 = usePointerPosition();
  const pos2 = useDelayedValue(pos1, 100);
  const pos3 = useDelayedValue(pos2, 200);
  const pos4 = useDelayedValue(pos3, 100);
  const pos5 = useDelayedValue(pos3, 50);
  return (
    <>
      <Dot position={pos1} opacity={1} />
      <Dot position={pos2} opacity={0.8} />
      <Dot position={pos3} opacity={0.6} />
      <Dot position={pos4} opacity={0.4} />
      <Dot position={pos5} opacity={0.2} />
    </>
  );
}

function Dot({ position, opacity }) {
  return (
    <div style={{
      position: 'absolute',
      backgroundColor: 'pink',
      borderRadius: '50%',
      opacity,
      transform: \`translate(\${position.x}px, \${position.y}px)\`,
      pointerEvents: 'none',
      left: -20,
      top: -20,
      width: 40,
      height: 40,
    }} />
  );
}`},{file:"src/usePointerPosition.js",lang:"js",code:`import { useState, useEffect } from 'react';

export function usePointerPosition() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  useEffect(() => {
    function handleMove(e) {
      setPosition({ x: e.clientX, y: e.clientY });
    }
    window.addEventListener('pointermove', handleMove);
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);
  return position;
}`},{file:"styles.css",lang:"css",code:"body { min-height: 300px; }"}],answer:'<p>Here is a working version. You keep the <code>delayedValue</code> as a state variable. When <code>value</code> updates, your Effect schedules a timeout to update the <code>delayedValue</code>. This is why the <code>delayedValue</code> always "lags behind" the actual <code>value</code>.</p><p>Note that this Effect <i>does not</i> need cleanup. If you called <code>clearTimeout</code> in the cleanup function, then each time the <code>value</code> changes, it would reset the already scheduled timeout. To keep the movement continuous, you want all the timeouts to fire.</p>',answerFiles:[{file:"App.js",lang:"js",code:`import { useState, useEffect } from 'react';
import { usePointerPosition } from './usePointerPosition.js';

function useDelayedValue(value, delay) {
  const [delayedValue, setDelayedValue] = useState(value);

  useEffect(() => {
    setTimeout(() => {
      setDelayedValue(value);
    }, delay);
  }, [value, delay]);

  return delayedValue;
}

export default function Canvas() {
  const pos1 = usePointerPosition();
  const pos2 = useDelayedValue(pos1, 100);
  const pos3 = useDelayedValue(pos2, 200);
  const pos4 = useDelayedValue(pos3, 100);
  const pos5 = useDelayedValue(pos3, 50);
  return (
    <>
      <Dot position={pos1} opacity={1} />
      <Dot position={pos2} opacity={0.8} />
      <Dot position={pos3} opacity={0.6} />
      <Dot position={pos4} opacity={0.4} />
      <Dot position={pos5} opacity={0.2} />
    </>
  );
}

function Dot({ position, opacity }) {
  return (
    <div style={{
      position: 'absolute',
      backgroundColor: 'pink',
      borderRadius: '50%',
      opacity,
      transform: \`translate(\${position.x}px, \${position.y}px)\`,
      pointerEvents: 'none',
      left: -20,
      top: -20,
      width: 40,
      height: 40,
    }} />
  );
}`},{file:"src/usePointerPosition.js",lang:"js",code:`import { useState, useEffect } from 'react';

export function usePointerPosition() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  useEffect(() => {
    function handleMove(e) {
      setPosition({ x: e.clientX, y: e.clientY });
    }
    window.addEventListener('pointermove', handleMove);
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);
  return position;
}`},{file:"styles.css",lang:"css",code:"body { min-height: 300px; }"}]}]}},o={1:["learn"],2:["learn","thinking-in-react"],3:["installation","editor-setup"],4:["creating-a-react-app","installation"],5:["creating-a-react-app","build-a-react-app-from-scratch"],6:["build-a-react-app-from-scratch"],7:["writing-markup-with-jsx"],8:["javascript-in-jsx-with-curly-braces"],9:["your-first-component"],10:["importing-and-exporting-components"],11:["passing-props-to-a-component"],12:["passing-props-to-a-component","understanding-your-ui-as-a-tree"],13:[],14:["passing-props-to-a-component"],15:["passing-props-to-a-component"],16:["passing-props-to-a-component"],17:["passing-props-to-a-component"],18:["passing-props-to-a-component"],19:["passing-props-to-a-component"],20:["conditional-rendering"],21:["conditional-rendering"],22:[],23:["thinking-in-react"],24:["rendering-lists"],25:["rendering-lists"],26:["rendering-lists"],27:["conditional-rendering"],28:["passing-props-to-a-component"],29:["responding-to-events"],30:["responding-to-events"],31:["responding-to-events"],32:["responding-to-events"],33:["state-a-components-memory"],34:["state-a-components-memory"],35:["state-a-components-memory","conditional-rendering"],36:["conditional-rendering","state-a-components-memory"],37:["reacting-to-input-with-state"],38:["queueing-a-series-of-state-updates"],39:["state-as-a-snapshot"],40:["reacting-to-input-with-state"],41:["choosing-the-state-structure"],42:["choosing-the-state-structure"],43:["choosing-the-state-structure"],44:["choosing-the-state-structure"],45:["sharing-state-between-components"],46:[],47:[],48:[],49:[],50:[],51:[],52:[],53:[],54:[],55:[],56:[],57:["synchronizing-with-effects","lifecycle-of-reactive-effects"],58:["synchronizing-with-effects"],59:["rendering-lists"],60:["synchronizing-with-effects"],61:["synchronizing-with-effects"],62:["synchronizing-with-effects"],63:["conditional-rendering"],64:["reacting-to-input-with-state"],65:["reacting-to-input-with-state"],66:["reacting-to-input-with-state"],67:["reacting-to-input-with-state"],68:["managing-state"],69:["managing-state"],70:["managing-state"],71:["sharing-state-between-components"],72:["sharing-state-between-components"]},a=["keeping-components-pure","updating-objects-in-state","updating-arrays-in-state","preserving-and-resetting-state","extracting-state-logic-into-a-reducer","passing-data-deeply-with-context","referencing-values-with-refs","manipulating-the-dom-with-refs","you-might-not-need-an-effect","separating-events-from-effects","removing-effect-dependencies","reusing-logic-with-custom-hooks"],s={source:e,generatedAt:n,pages:t,episodes:o,extra:a};export{s as default,o as episodes,a as extra,n as generatedAt,t as pages,e as source};
