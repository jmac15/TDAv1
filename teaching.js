// ── CHAPTERS ──
const chapters = [
  {
    id: 'ch1',
    label: 'Chapter 1',
    type: 'chapter',
    title: 'Fundamental Change in Education',
    excerpt: 'Discusses the structural social and economic changes affecting education in a digital age, the skills needed by graduates, and how technology is leading to changes in teaching and learning.',
    takeaways: [
      'Teaching methods need to help develop skills that serve both knowledge development and preparation for a knowledge-based society.',
      'As student numbers have increased, teaching has regressed towards information transmission — yet critical thinking and exploration are the very skills most needed.',
      'The wide diversity of the student body requires more focus on teaching methods that provide support, more individualisation, and more flexible delivery.',
      'Online learning is a continuum; every instructor and institution needs to decide where on this continuum a particular course or program should be.',
      'As more academic content becomes openly and freely available, students will look increasingly to institutions for learning support rather than content delivery — putting greater focus on teaching skills.',
      'Faculty need a strong framework for assessing the value of different technologies, and for deciding how or when these make sense to use.',
    ],
    content: `
      <h2 id="c1-knowledge-society">1.1 Structural Changes: The Growth of a Knowledge Society</h2>
      <p>In a digital age, we are surrounded — indeed, immersed — in technology. Furthermore, the rate of technological change shows no sign of slowing down. Technology is leading to massive changes in the economy, in the way we communicate and relate to each other, and increasingly in the way we learn. Yet our educational institutions were built largely for another age, based around an industrial rather than a digital era.</p>
      <p>Thus teachers and instructors are faced with a massive challenge of change. How can we ensure that we are developing the kinds of graduates from our courses and programs that are fit for an increasingly volatile, uncertain, complex and ambiguous future? What should we continue to protect in our teaching methods (and institutions), and what needs to change?</p>
      <p>One of the many challenges institutions face is in essence a good one, and that is increased demand, particularly for post-secondary education. Knowledge has become an increasingly important element of economic development and job creation. Economically, competitive advantage goes increasingly to those companies and industries that can leverage gains in knowledge. Indeed, knowledge workers often create their own jobs, starting up companies to provide new services or products that did not exist before they graduated.</p>

      <h2 id="c1-knowledge-workers">1.1.3 Knowledge-Based Workers</h2>
      <p>There are certain common features of knowledge-based workers in a digital age:</p>
      <ul>
        <li>They usually work in small companies (less than 10 people)</li>
        <li>They sometimes own their own business or are self-employed</li>
        <li>The nature of their work tends to change over time, in response to market and technological developments</li>
        <li>They are digitally competent — digital technology is often a key component of their work</li>
        <li>They depend heavily on informal social networks to bring in business and stay current</li>
        <li>They need to keep on learning to stay on top of their work, and to manage that learning for themselves</li>
        <li>Above all, they need to be flexible, to adapt to rapidly changing conditions</li>
      </ul>

      <h2 id="c1-skills">1.2 The Skills Needed in a Digital Age</h2>
      <p>In a knowledge-based society, the following skills are particularly important:</p>
      <ul>
        <li><strong>Independent thinking and judgement</strong> — the ability to find, evaluate, and apply information</li>
        <li><strong>Digital literacy</strong> — the ability to use digital technology effectively and ethically</li>
        <li><strong>Communication skills</strong> — including the ability to work collaboratively using digital tools</li>
        <li><strong>Knowledge management</strong> — finding, evaluating, appropriately using, and creating knowledge</li>
        <li><strong>Problem-solving and innovation</strong> — applying knowledge creatively to complex situations</li>
        <li><strong>Self-management</strong> — the ability to manage one's own learning and professional development</li>
      </ul>

      <h2 id="c1-technology">1.7 From the Periphery to the Centre: Technology Changing Teaching</h2>
      <p>Technology is not just an add-on to teaching — it is increasingly central to it. The Internet has made it possible for almost any content to be freely available to anyone, anywhere, at any time. This fundamentally changes the role of the teacher. If students can access content freely, the role of the teacher shifts from being a transmitter of knowledge to a guide who helps students navigate, evaluate, and make sense of knowledge.</p>
      <p>Every institution now needs to think carefully about how technology fits within its teaching strategy. Online learning is not a separate activity happening at the periphery; it is increasingly moving to the centre of institutional strategy for teaching and learning.</p>

      <h2 id="c1-navigating">1.8 Navigating New Developments in Technology and Online Learning</h2>
      <p>Every new technology is heralded as the solution to the challenges of education — radio, television, computers, the internet, MOOCs. Each has brought something valuable, and each has also failed to live up to the hype. The key is to understand what any new technology does well and what it does not do so well, and to integrate it thoughtfully into a broader teaching and learning strategy. A framework for making these decisions is provided throughout this book.</p>
    `
  },
  {
    id: 'ch2',
    label: 'Chapter 2',
    type: 'chapter',
    title: 'The Nature of Knowledge and the Implications for Teaching',
    excerpt: 'Discusses the relationship between views on the nature of knowledge and how we decide to teach. Covers epistemology, theories of learning from behaviourism to connectivism, and whether technology changes the nature of knowledge itself.',
    takeaways: [
      'Teaching is a highly complex occupation that does not lend itself to broad generalisations, but it is possible to provide guidelines based on best practices, theory, and research.',
      'Our underlying beliefs and values shape our approach to teaching — these are often implicit and not directly shared with students, even though they are seen as essential to becoming an expert.',
      'Different theories of learning reflect different views on the nature of knowledge.',
      'Every teacher starts from some epistemological or theoretical position, even if it is not explicit or even consciously held.',
      'Academic knowledge is different from other forms of knowledge, and is even more relevant today in a digital age.',
      'Teachers must also be aware of other forms of knowledge and ensure students develop the full range of knowledge and skills needed in a digital age.',
    ],
    content: `
      <h2 id="c2-art">2.1 Art, Theory, Research, and Best Practices in Teaching</h2>
      <p>Teaching is both an art and a science. Good teaching requires a good grasp of the subject matter, but it also requires knowledge about how to teach — how to present information clearly, how to engage students, how to design activities that lead to learning. Best practices in teaching emerge from a combination of theory, research, and experience.</p>
      <p>However, not all good teaching is informed by an explicit theoretical framework. Many excellent teachers have developed highly effective methods through trial and error, through watching other teachers, and through feedback from students. The challenge in a digital age is that the context of teaching is changing so rapidly that experience alone is not sufficient.</p>

      <h2 id="c2-epistemology">2.2 Epistemology and Theories of Learning</h2>
      <p>Epistemology is the study of knowledge — what it is, how we know things, and what the limits of knowledge are. Different epistemological positions lead to different views about how teaching and learning should be designed. The main theories of learning, roughly in historical order, are:</p>
      <ul>
        <li><strong>Objectivism/Behaviourism</strong> — knowledge exists independently of the learner; teaching is about transmitting knowledge</li>
        <li><strong>Cognitivism</strong> — learning involves internal mental processes; teaching should help learners organise and store information</li>
        <li><strong>Constructivism</strong> — learners construct their own understanding; teaching should provide rich experiences from which learning can emerge</li>
        <li><strong>Connectivism</strong> — learning occurs through the connections we make in networks; teaching involves helping learners build and navigate those networks</li>
      </ul>

      <h2 id="c2-behaviourism">2.3 Objectivism and Behaviourism</h2>
      <p>Behaviourism is based on the idea that learning can be observed through changes in behaviour. Knowledge is seen as objective — it exists independently of the knower — and teaching is about transmitting this objective knowledge to the learner. Behaviourist approaches to teaching are characterised by clear learning objectives, direct instruction, frequent testing, and rewards for correct responses.</p>
      <p>Behaviourism works well for training in specific skills, and for teaching factual content that needs to be recalled accurately. However, it has significant limitations for developing higher-order thinking skills, creativity, or the ability to apply knowledge in novel situations.</p>

      <h2 id="c2-constructivism">2.5 Constructivism</h2>
      <p>Constructivism holds that learners do not passively receive knowledge — they actively construct it by relating new information to what they already know. Key constructivist principles include:</p>
      <ul>
        <li>Prior knowledge is the most important factor in new learning</li>
        <li>Learners benefit from working with concrete examples and real-world contexts</li>
        <li>Discussion and collaboration help learners refine their understanding</li>
        <li>Reflection is a critical part of learning</li>
      </ul>

      <h2 id="c2-connectivism">2.6 Connectivism</h2>
      <p>Connectivism, developed by George Siemens and Stephen Downes, is a learning theory for the digital age. It argues that knowledge is distributed across networks of people and digital resources, and that learning involves the ability to connect to and navigate these networks. The ability to find and synthesise information is more important than storing it in memory.</p>
      <p>Connectivism has been particularly influential in thinking about MOOCs and other forms of open online learning. It remains controversial — some argue it is not a learning theory in the traditional sense, but rather a pedagogy — but it has captured something important about how learning actually works in a connected world.</p>

      <h2 id="c2-changing">2.7 Is the Nature of Knowledge Changing?</h2>
      <p>Technology is not just changing how we access knowledge — it may be changing the nature of knowledge itself. When Wikipedia exists, does it matter if you can recall facts from memory? When algorithms can perform complex analysis, what is the role of human analytical skill? These are genuinely open questions that educators need to grapple with.</p>
      <p>What seems clear is that the ability to evaluate knowledge — to distinguish reliable information from unreliable, to understand the context and limitations of any knowledge claim — becomes more rather than less important in a world of information abundance.</p>
    `
  },
  {
    id: 'ch3',
    label: 'Chapter 3',
    type: 'chapter',
    title: 'Methods of Teaching: Campus-Focused',
    excerpt: 'Examines campus-based teaching methods from five perspectives: transmissive lectures, interactive seminars, apprenticeship, experiential learning, and the nurturing and social reform models.',
    takeaways: [
      'No single method is likely to meet all the requirements teachers face in a digital age.',
      'Methods that focus on conceptual development — such as dialogue, discussion, and experiential learning — are more likely to develop the high-level skills required in a digital age.',
      'It is not just conceptual skills that are needed, but the combination of conceptual, practical, personal and social skills in highly complex situations.',
      'Nearly all of these teaching methods are media or technology independent — what matters is the efficacy and expertise in appropriately choosing and using the teaching method.',
      'New technologies offer new possibilities for teaching, including more practice, reaching new target groups, and increasing the productivity of both teachers and the system as a whole.',
    ],
    content: `
      <h2 id="c3-five">3.1 Five Perspectives on Teaching</h2>
      <p>There is no single "right" way to teach. Different subjects, different learners, and different contexts call for different approaches. Pratt (1998) identified five perspectives on teaching, each reflecting a different set of values and assumptions about the nature of knowledge and learning:</p>
      <ol>
        <li><strong>Transmission</strong> — effective teaching means delivering content efficiently</li>
        <li><strong>Apprenticeship</strong> — effective teaching means enculturating students into the norms of a discipline</li>
        <li><strong>Developmental</strong> — effective teaching means helping students develop increasingly sophisticated ways of reasoning</li>
        <li><strong>Nurturing</strong> — effective teaching means cultivating self-confidence and intrinsic motivation</li>
        <li><strong>Social Reform</strong> — effective teaching means preparing students to transform society</li>
      </ol>

      <h2 id="c3-lecture">3.3 Transmissive Lectures: Learning by Listening</h2>
      <p>The lecture is the dominant teaching method in higher education. Lectures are efficient for delivering large amounts of information to large numbers of students simultaneously. However, research consistently shows that students retain relatively little of what they hear in lectures, and that passive listening is not an effective way to develop higher-order thinking skills.</p>
      <p>Lectures are most appropriate when:</p>
      <ul>
        <li>Presenting a coherent synthesis of complex material that would take students much longer to read</li>
        <li>Providing context, perspective, or critique that goes beyond what is in textbooks</li>
        <li>Demonstrating ways of thinking about a problem or approaching a topic</li>
        <li>Inspiring and motivating students through the instructor's own enthusiasm</li>
      </ul>

      <h2 id="c3-interactive">3.4 Interactive Lectures, Seminars, and Tutorials: Learning by Talking</h2>
      <p>The most effective teaching involves dialogue and discussion. Socratic questioning, seminars, tutorials, and interactive lectures where students are regularly required to discuss, question, and apply ideas are consistently shown to be more effective than pure transmission for developing conceptual understanding and higher-order thinking.</p>
      <p>The challenge in a digital age is scale. Dialogue and discussion are much easier in small groups than in large lectures. Technology can help — online discussion forums, audience response systems, breakout rooms in video conferences — but these tools work best when they are integrated into a coherent teaching approach.</p>

      <h2 id="c3-experiential">3.6 Experiential Learning: Learning by Doing (2)</h2>
      <p>Experiential learning models (Kolb, 1984) suggest that learning is most effective when it involves a cycle of:</p>
      <ol>
        <li>Concrete experience — doing or encountering something</li>
        <li>Reflective observation — stepping back and thinking about what happened</li>
        <li>Abstract conceptualisation — forming general principles from the reflection</li>
        <li>Active experimentation — applying those principles in new situations</li>
      </ol>
      <p>Problem-based learning, project-based learning, and case-based learning are all forms of experiential learning that have shown consistently strong results for developing both subject knowledge and transferable skills. Digital technologies provide new possibilities for experiential learning — simulations, virtual field trips, online collaborative projects — that can extend the reach of this approach.</p>
    `
  },
  {
    id: 'ch4',
    label: 'Chapter 4',
    type: 'chapter',
    title: 'Methods of Teaching with an Online Focus',
    excerpt: 'Examines key approaches to online teaching and learning design: the ADDIE model, online collaborative learning, competency-based learning, communities of practice, and agile design.',
    takeaways: [
      'Traditional classroom teaching, especially transmissive lectures, was designed for another age and requires rethinking.',
      'The key shift is towards greater emphasis on skills — particularly knowledge management — and less on memorising content.',
      'There is no one "best" design model for all circumstances, but online collaborative learning, experiential learning and agile design best meet many criteria for skills needed in a digital age.',
      'Design models are not dependent on a particular mode of delivery — they can operate as well online as in class.',
      'In an increasingly volatile, uncertain, complex and ambiguous world, we need design models for teaching that are light and nimble.',
    ],
    content: `
      <h2 id="c4-models">4.1 Online Learning and Teaching Methods</h2>
      <p>Online learning is not a single thing. It encompasses everything from recorded lectures watched by individual students to massive collaborative learning networks involving thousands of people. The choice of online learning model should be driven by what you want your students to learn and how you want them to learn it — not by the technology available.</p>

      <h2 id="c4-addie">4.3 The ADDIE Model</h2>
      <p>The ADDIE model (Analysis, Design, Development, Implementation, Evaluation) is one of the most widely used frameworks for instructional design. It provides a systematic process for developing online courses:</p>
      <ul>
        <li><strong>Analysis</strong> — understand the learners, their needs, the context, and the desired outcomes</li>
        <li><strong>Design</strong> — specify learning objectives, structure the content, select teaching methods and media</li>
        <li><strong>Development</strong> — create the actual content and materials</li>
        <li><strong>Implementation</strong> — deliver the course</li>
        <li><strong>Evaluation</strong> — assess the effectiveness of the course and make improvements</li>
      </ul>
      <p>The ADDIE model is useful as a checklist but should not be followed too rigidly. Learning design is rarely linear — insights from one stage will feed back into earlier stages. The model also tends to result in courses that are heavily content-focused, which may not be appropriate for developing the skills needed in a digital age.</p>

      <h2 id="c4-ocl">4.4 Online Collaborative Learning</h2>
      <p>Online collaborative learning (OCL), developed by Linda Harasim (2012), is a model that places collaborative activities at the heart of the learning design. Students work together online to solve problems, create artefacts, or discuss ideas. The instructor's role is to facilitate and guide rather than transmit.</p>
      <p>OCL is particularly well-suited to developing higher-order thinking skills and the collaborative skills needed in a digital age. Research shows it can be at least as effective as face-to-face learning for most learning outcomes, and more effective for some — particularly where diverse perspectives enrich the learning.</p>

      <h2 id="c4-competency">4.5 Competency-Based Learning</h2>
      <p>Competency-based learning (CBL) shifts the focus from time spent in class to demonstrated mastery of competencies. Students progress when they can demonstrate that they have mastered a particular skill or body of knowledge, rather than when a specified period of time has elapsed. This approach has significant implications for online learning, where it is much easier to provide personalised learning paths and to assess mastery of competencies flexibly.</p>

      <h2 id="c4-agile">4.7 Agile Design: Flexible Designs for Learning</h2>
      <p>Agile design, borrowed from software development, involves building courses in small, iterative cycles, with frequent feedback and adjustments. Rather than designing a complete course before it is taught, an agile approach involves designing a core structure, teaching it, getting feedback, and revising. This approach is better suited to the rapid pace of change in knowledge and technology than traditional "waterfall" design processes that complete all design before any teaching begins.</p>
      <p>Agile design also fits well with the development of flexible, adaptive learning environments where the content and activities can be adjusted based on the needs and interests of particular learners.</p>
    `
  },
  {
    id: 'ch5',
    label: 'Chapter 5',
    type: 'chapter',
    title: 'MOOCs',
    excerpt: 'MOOCs (Massive, Open, Online Courses) are the most disruptive of all technologically-based innovations in higher education. This chapter covers their history, design variations, strengths and weaknesses, and political and social drivers.',
    takeaways: [
      'MOOCs are forcing every higher education institution to think carefully about its strategy for online teaching and its approach to open education.',
      'MOOCs are not the only form of online learning or open educational resources — their strengths and weaknesses need to be assessed within the overall context of online learning.',
      'There are considerable differences in the design of MOOCs, reflecting different purposes and philosophies.',
      'There are currently major structural limitations in MOOCs for developing deep or transformative learning, or for developing the high-level knowledge and skills needed in a digital age.',
      'MOOCs could well replace some forms of traditional teaching such as large lecture classes, but are more likely to remain an important supplement or alternative to other educational methods.',
      'Perhaps the greatest value of MOOCs in the future will be for providing a means for tackling large global problems through community action.',
    ],
    content: `
      <h2 id="c5-history">5.1 Brief History</h2>
      <p>The term MOOC was used for the first time in 2008 for a course offered by the Extension Division of the University of Manitoba in Canada. This non-credit course, <em>Connectivism and Connective Knowledge (CK08)</em>, was designed by George Siemens, Stephen Downes and Dave Cormier. It enrolled 27 on-campus students who paid a tuition fee but was also offered online for free. Much to the surprise of the instructors, 2,200 students enrolled in the free online version.</p>
      <p>In the fall of 2011, two computer science professors from Stanford University, Sebastian Thrun and Peter Norvig, launched a MOOC on artificial intelligence that attracted 160,000 students. This sparked enormous media attention and investor interest, leading to the founding of Coursera, Udacity, and edX in 2012, which the New York Times called the "Year of the MOOC."</p>

      <h2 id="c5-what">5.2 What is a MOOC?</h2>
      <p>A MOOC is a course that is:</p>
      <ul>
        <li><strong>Massive</strong> — designed to accommodate very large numbers of students</li>
        <li><strong>Open</strong> — free and available to anyone</li>
        <li><strong>Online</strong> — delivered entirely over the internet</li>
        <li><strong>Course</strong> — structured around a curriculum with a start and end date</li>
      </ul>
      <p>In practice, the definitions of each of these terms are contested. "Open" in particular means different things to different people — is it just about price, or does it also imply open licensing and open access to materials?</p>

      <h2 id="c5-types">5.3 Variations in MOOC Design</h2>
      <p>Two main types of MOOC have emerged:</p>
      <ul>
        <li><strong>xMOOCs</strong> — typically instructor-led, with recorded lectures, auto-graded quizzes, and discussion forums. These are the most common type, offered by platforms such as Coursera, edX, and Udacity.</li>
        <li><strong>cMOOCs</strong> — based on connectivist principles, where the community of participants drives the learning through blogs, social media, and collaborative activities. The original 2008 MOOC was a cMOOC.</li>
      </ul>
      <p>Between these two poles, there is a wide variety of MOOC designs, and the distinction between MOOCs and other forms of online learning is increasingly blurred.</p>

      <h2 id="c5-strengths">5.4 Strengths and Weaknesses of MOOCs</h2>
      <p><strong>Strengths:</strong></p>
      <ul>
        <li>Providing access to high-quality educational content to anyone in the world</li>
        <li>Creating large communities of learners with shared interests</li>
        <li>Providing opportunities for non-formal learning and professional development</li>
        <li>Forcing universities to think more carefully about what they do and why</li>
      </ul>
      <p><strong>Weaknesses:</strong></p>
      <ul>
        <li>Very high dropout rates (typically 90-95% of registrants do not complete)</li>
        <li>Difficulty in providing personalised feedback at scale</li>
        <li>Limited ability to develop higher-order thinking skills or transformative learning</li>
        <li>Tend to serve those who are already well-educated rather than those with the greatest need</li>
        <li>Assessment and credentialing remain problematic</li>
      </ul>
    `
  },
  {
    id: 'ch6',
    label: 'Chapter 6',
    type: 'chapter',
    title: 'Understanding Technology in Education',
    excerpt: 'Provides a framework for analysing educational technologies. Covers the difference between media and technologies, broadcast vs communicative media, the time and space dimensions of media, and media richness.',
    takeaways: [
      'Technologies are merely tools. What matters more is how they are applied — the same technology can be used in many different ways in education.',
      'By focusing on media rather than individual technologies, we can include face-to-face teaching as a medium, enabling comparisons along a number of dimensions.',
      'The six key building blocks of media are: face-to-face teaching, text, graphics, audio, video, and computing.',
      'Media differ in their formats, symbol systems, and cultural values — their unique features are increasingly called the "affordances" of a medium.',
      'Three key characteristics of educational media are: broadcast vs communicative, synchronous vs asynchronous, and single vs rich media.',
      'Over time, media have tended to become more communicative, asynchronous, and "rich", offering teachers and learners more powerful tools.',
      'The Internet is an extremely powerful medium because it can encompass all the characteristics and dimensions of educational media.',
    ],
    content: `
      <h2 id="c6-challenge">6.1 Choosing Technologies: The Challenge</h2>
      <p>Teachers and instructors face a bewildering array of technologies that could potentially be used in their teaching. New technologies emerge constantly, each accompanied by claims about how they will transform education. How should an instructor make sense of all this?</p>
      <p>The starting point must be clarity about what you want your students to learn. Technology choices should follow from learning goals, not the other way around. A new technology should only be adopted if it enables students to learn more effectively, or more efficiently, than would be possible without it.</p>

      <h2 id="c6-history">6.2 A Short History of Educational Technology</h2>
      <p>Every new communication technology has been heralded as a potential revolution in education: print, radio, television, video, computers, the internet. Each has brought something valuable, and each has been accompanied by hype that exceeded the reality. A key lesson from history is that technology tends to be used initially to replicate existing practices rather than to transform them — the first filmed lectures were literally films of people lecturing.</p>

      <h2 id="c6-media">6.3 Media or Technology?</h2>
      <p>A useful distinction is between <em>technology</em> (the tools and equipment) and <em>media</em> (the ways in which those tools are used to communicate). For example, video is a technology, but it can be used in many different ways — as a recorded lecture, as a documentary, as a student-created artefact, as a live webinar. These different uses of the same technology can serve very different educational purposes.</p>
      <p>By thinking in terms of media rather than technology, we can focus on what really matters: the educational experience we are trying to create.</p>

      <h2 id="c6-broadcast">6.4 Broadcast vs Communicative Media</h2>
      <p>A critical distinction is between broadcast media (which allow one-to-many communication, such as recorded lectures or textbooks) and communicative media (which allow two-way or many-to-many communication, such as discussion forums or video calls). Both have important roles in education, but the right balance depends on your teaching goals.</p>
      <p>In general, broadcast media are efficient for transmitting information, while communicative media are essential for developing dialogue, collaboration, and higher-order thinking.</p>

      <h2 id="c6-time-space">6.5 The Time and Space Dimensions of Media</h2>
      <p>Educational media can also be analysed along the dimensions of time and space:</p>
      <ul>
        <li><strong>Synchronous media</strong> require everyone to be present at the same time (e.g. lectures, video calls)</li>
        <li><strong>Asynchronous media</strong> allow participants to engage at different times (e.g. recorded lectures, discussion forums, email)</li>
        <li><strong>Co-located media</strong> require physical presence in the same space</li>
        <li><strong>Remote media</strong> can be used from any location</li>
      </ul>
      <p>These dimensions are critical for decisions about mode of delivery — who your students are, where they are, and when they can engage with learning.</p>
    `
  },
  {
    id: 'ch7',
    label: 'Chapter 7',
    type: 'chapter',
    title: 'Pedagogical Differences Between Media',
    excerpt: 'Identifies the main pedagogical characteristics of text, audio, video, computing, and social media, and provides a framework for determining appropriate pedagogical roles for different media.',
    takeaways: [
      'Text, audio, video, computing and social media all have unique characteristics that make them useful for teaching and learning.',
      'The choice of media will be determined by: teaching philosophy, presentational requirements of the subject matter, skills to be developed, and the imagination of the teacher.',
      'Learners now have powerful tools through social media for creating their own learning materials or demonstrating their knowledge.',
      'Content is now increasingly open and freely available — learners can seek, use and apply information beyond what a professor may dictate.',
      'Teachers need to find the middle ground between complete learner freedom and over-direction to enable learners to develop the key skills needed in a digital age.',
    ],
    content: `
      <h2 id="c7-thinking">7.1 Thinking About Pedagogical Differences</h2>
      <p>Before choosing which media to use, it is important to be clear about what you want your students to learn. Different media have different strengths and limitations — they are not interchangeable. The choice of medium should be driven by the learning outcomes you are aiming for, not by what happens to be available or fashionable.</p>
      <p>There are five critical questions to ask when selecting media:</p>
      <ol>
        <li>What is my underlying epistemological position about knowledge and teaching?</li>
        <li>What are the desired learning outcomes from the teaching?</li>
        <li>What teaching methods will be employed to facilitate those learning outcomes?</li>
        <li>What are the unique educational characteristics of each medium, and how well do these match the requirements?</li>
        <li>What resources are available?</li>
      </ol>

      <h2 id="c7-text">7.2 Text</h2>
      <p>Text is the most widely used medium in education, and for good reasons. Text allows readers to proceed at their own pace, to re-read, to annotate, and to skim and scan for relevant information. Text is also the most easily searchable and the most easily adapted and repurposed. Its major limitation is that it is not always the most engaging medium, and it does not support the communication of movement, process, or affect as well as other media.</p>
      <p>Well-designed text — with clear headings, appropriate chunking, good use of examples and illustrations, and activities that require active engagement — can be highly effective for developing conceptual understanding.</p>

      <h2 id="c7-audio">7.3 Audio</h2>
      <p>Audio is a powerful medium for communicating passion, nuance, and personal perspective. The human voice carries emotional information that text cannot easily convey. Podcasts and audio lectures are increasingly used in higher education, and they work particularly well for:</p>
      <ul>
        <li>Personal introductions and reflections from the instructor</li>
        <li>Interviews with experts</li>
        <li>Storytelling and case studies</li>
        <li>Language learning</li>
        <li>Music and performance</li>
      </ul>

      <h2 id="c7-video">7.4 Video</h2>
      <p>Video combines the personal qualities of audio with the ability to show movement, process, and visual information. It is particularly effective for:</p>
      <ul>
        <li>Demonstrations and procedures</li>
        <li>Experiments and field observations</li>
        <li>Case studies and scenarios</li>
        <li>Capturing performances</li>
        <li>Showing things that cannot otherwise be seen (slow motion, microscopy, historical footage)</li>
      </ul>
      <p>Research on video length is clear: shorter is better. Videos of 6 minutes or less are watched to completion far more often than longer videos, and the engagement rate drops sharply after about 9 minutes.</p>

      <h2 id="c7-computing">7.5 Computing</h2>
      <p>Computing includes a very wide range of educational applications: simulations, games, interactive exercises, data analysis tools, virtual reality environments, and AI tutors. Computing is uniquely powerful because it can provide:</p>
      <ul>
        <li>Immediate, personalised feedback</li>
        <li>Adaptive pathways through content</li>
        <li>Safe environments for experimentation and practice</li>
        <li>Access to complex data and models</li>
        <li>Tools for creation and collaboration</li>
      </ul>

      <h2 id="c7-social">7.6 Social Media</h2>
      <p>Social media are two-way, many-to-many communication tools. They are increasingly important in education because they enable learners to connect with each other, with experts, and with real-world communities of practice. Used well, social media can foster peer learning, develop the ability to communicate in professional contexts, and create authentic learning experiences.</p>
      <p>However, social media also bring risks: concerns about privacy, potential for distraction, the challenge of managing online discussions, and the risk of reinforcing misinformation. Teachers need to think carefully about how and when to use social media in their teaching.</p>
    `
  },
  {
    id: 'ch8',
    label: 'Chapter 8',
    type: 'chapter',
    title: 'Choosing and Using Media in Education: The SECTIONS Model',
    excerpt: 'Provides the SECTIONS framework — a comprehensive set of criteria for making effective decisions about the choice and use of media for teaching and learning: Students, Ease of use, Costs, Teaching functions, Interaction, Organisational issues, Networking, and Security.',
    takeaways: [
      'Selecting media and technologies is a complex process, involving a very wide range of interacting variables.',
      'There is currently no adequate theory or process for media selection. The SECTIONS model provides a set of criteria to help inform an instructor when making decisions.',
      'Because of the wide range of factors influencing media selection and use, an inductive or intuitive approach — but one informed by careful analysis of all SECTIONS criteria — is a practical way to approach decision-making.',
    ],
    content: `
      <h2 id="c8-sections">The SECTIONS Model</h2>
      <p>The SECTIONS model provides a comprehensive framework for making decisions about which media and technologies to use for teaching and learning. It does not provide a formula — no formula exists — but it does provide a set of questions that, when answered thoughtfully, can guide sound decision-making.</p>
      <p>SECTIONS stands for:</p>
      <ul>
        <li><strong>S</strong>tudents</li>
        <li><strong>E</strong>ase of use</li>
        <li><strong>C</strong>osts</li>
        <li><strong>T</strong>eaching functions</li>
        <li><strong>I</strong>nteraction</li>
        <li><strong>O</strong>rganisational issues</li>
        <li><strong>N</strong>etworking</li>
        <li><strong>S</strong>ecurity and privacy</li>
      </ul>

      <h2 id="c8-students">8.2 Students</h2>
      <p>The most important consideration in any media decision is who your students are. Key questions include:</p>
      <ul>
        <li>What technologies do your students have reliable access to?</li>
        <li>What are their digital skills and comfort levels with technology?</li>
        <li>What are their demographics — age, location, work and family commitments?</li>
        <li>What are their learning preferences and prior approaches to learning?</li>
        <li>Are there students with disabilities who need particular accommodations?</li>
      </ul>

      <h2 id="c8-ease">8.3 Ease of Use</h2>
      <p>Ease of use matters for both instructors and students. A technology that is difficult to use will consume time and generate frustration, distracting from learning. Key questions include the reliability of the technology, the quality of technical support available, and the stability of the company or community providing the technology.</p>

      <h2 id="c8-costs">8.4 Cost</h2>
      <p>Cost needs to be considered both in terms of money and time. Faculty time is often the most significant cost in online learning. Creating high-quality online materials takes much longer than most people expect. The cost of a technology must be weighed against the learning benefits it provides.</p>

      <h2 id="c8-teaching">8.5 Teaching and Media Selection</h2>
      <p>The choice of media should support the teaching methods and learning outcomes you have chosen. Different media are better suited to different teaching functions — presenting information, facilitating discussion, providing practice, enabling collaboration, supporting assessment.</p>

      <h2 id="c8-interaction">8.6 Interaction</h2>
      <p>Interaction is one of the most important factors in effective learning. Different types of interaction — student-teacher, student-student, student-content — require different media. The right media choice will support the types of interaction that are most important for the learning outcomes you are aiming for.</p>

      <h2 id="c8-security">8.9 Security and Privacy</h2>
      <p>Security and privacy are increasingly important considerations, especially when working with student data. Key questions include: what data does the technology collect, where is it stored, who has access to it, and what are the legal requirements in your jurisdiction? These considerations are often overlooked but can have serious consequences if not addressed.</p>
    `
  },
  {
    id: 'ch9',
    label: 'Chapter 9',
    type: 'chapter',
    title: 'Modes of Delivery',
    excerpt: 'Examines the continuum of technology-based learning from pure face-to-face teaching to fully online programs. Covers how to determine the most appropriate mode of delivery and the future role of the campus.',
    takeaways: [
      'There is a continuum of technology-based learning, from pure face-to-face teaching to fully online programs. Every teacher needs to decide where on this continuum a particular course or program should be.',
      'We lack good research evidence or theories to make this decision, though we have growing experience of the strengths and limitations of online learning.',
      'Four factors to consider when deciding on mode of delivery: student characteristics and needs; preferred teaching strategy; the pedagogical requirements of the subject matter; and the resources available.',
      'The move to blended or hybrid learning in particular means rethinking the use of the campus and the facilities needed to fully support learning in a hybrid mode.',
    ],
    content: `
      <h2 id="c9-continuum">9.1 The Continuum of Technology-Based Learning</h2>
      <p>Online learning, blended learning, flipped learning, hybrid learning, flexible learning, open learning and distance education are all terms used for the range of modes that exist between "pure" face-to-face teaching and fully online programs. At least the following modes can be identified:</p>
      <ul>
        <li><strong>Classroom teaching</strong> with no technology</li>
        <li><strong>Technology-enhanced classroom teaching</strong> (Powerpoint, clickers)</li>
        <li><strong>Blended learning</strong> — using an LMS to supplement classroom teaching</li>
        <li><strong>Flipped classroom</strong> — recorded lectures for home, class time for discussion</li>
        <li><strong>Hybrid learning</strong> — most learning online, occasional campus visits for specific activities</li>
        <li><strong>Fully online</strong> — all teaching and learning occurs online</li>
        <li><strong>MOOCs</strong> — fully online and open to anyone</li>
        <li><strong>Open educational resources</strong> — self-directed use of freely available materials</li>
      </ul>

      <h2 id="c9-comparing">9.2 Comparing Delivery Methods</h2>
      <p>No single mode of delivery is best for all purposes. The evidence suggests that well-designed online learning can be at least as effective as well-designed face-to-face teaching for most learning outcomes. However, different modes have different strengths and limitations:</p>
      <ul>
        <li>Face-to-face teaching is better for some types of interaction, for lab-based and practical work, and for certain kinds of social learning</li>
        <li>Online learning offers greater flexibility, potentially more personalisation, and access to a wider range of resources</li>
        <li>Blended learning, when well-designed, may combine the best of both</li>
      </ul>

      <h2 id="c9-student-needs">9.3 Which Mode? Student Needs</h2>
      <p>The most important factor in choosing a mode of delivery is the needs of your students. Students have different circumstances, preferences, and learning goals. Key considerations include:</p>
      <ul>
        <li>Where are your students? Can they easily access the campus?</li>
        <li>When are they available to study? Do they have jobs, family commitments?</li>
        <li>What technology do they have reliable access to?</li>
        <li>What are their learning preferences?</li>
        <li>What are the accessibility needs of specific students?</li>
      </ul>

      <h2 id="c9-campus">9.5 The Future of the Campus</h2>
      <p>If students can access most content online, what is the campus for? The campus remains important for activities that genuinely require physical co-presence — labs, studios, clinical practice, social experiences, certain kinds of discussion and collaboration. But as more activities move online, institutions need to think carefully about what they provide on campus and why.</p>
      <p>The most valuable uses of campus time are likely to be those that leverage the unique value of physical co-presence: hands-on practical work, intensive discussion and debate, social and cultural experiences, and serendipitous encounters. These are also the activities that are hardest to replicate online.</p>
    `
  },
  {
    id: 'ch10',
    label: 'Chapter 10',
    type: 'chapter',
    title: 'Trends in Open Education',
    excerpt: 'Examines how the instructor\'s role is being changed by developments in open learning. Covers open learning, open educational resources, open textbooks, open research and data, and the implications of openness for course design.',
    takeaways: [
      'Open educational resources offer many benefits but they need to be well designed and embedded within a rich learning environment to be effective.',
      'The increasing availability of OER, open textbooks, open research and open data means that in future, almost all academic content will be open and freely accessible over the Internet.',
      'As a result, students will increasingly look to institutions for learning support and help with the development of skills, rather than for the delivery of content.',
      'OER and other forms of open education will lead to increased modularisation and disaggregation of learning services, which are needed to respond to the increasing diversity of learner needs.',
      'MOOCs are essentially a dead end with regard to providing learners without adequate access to education with high quality qualifications. Their main value is for non-formal education and supporting communities of practice.',
      'OER, MOOCs, open textbooks and other digital forms of openness are important in helping to widen access to learning opportunities, but ultimately they are enhancements rather than a replacement for a well-funded public education system.',
    ],
    content: `
      <h2 id="c10-open-learning">10.1 Open Learning</h2>
      <p>Open learning is a philosophy that seeks to remove barriers to education — barriers of time, place, pace, and access. The open learning movement predates the internet; it includes correspondence education, the Open University, and community education. What the internet has done is dramatically lower the cost and increase the reach of open learning.</p>

      <h2 id="c10-oer">10.2 Open Educational Resources (OER)</h2>
      <p>Open Educational Resources (OER) are teaching, learning, and research materials that are released under a licence that allows others to freely use, adapt, and redistribute them. They include textbooks, videos, assessments, simulations, and other teaching materials.</p>
      <p>The value of OER is threefold:</p>
      <ol>
        <li><strong>Cost</strong> — OER are free to use, significantly reducing costs for students</li>
        <li><strong>Quality</strong> — many OER have been reviewed and improved by large communities of educators</li>
        <li><strong>Adaptability</strong> — OER can be customised to fit specific local needs and contexts</li>
      </ol>
      <p>However, OER are not a substitute for good teaching. A poorly designed course does not become good just because its materials are freely available. OER work best when they are embedded within a well-designed learning environment with appropriate learner support.</p>

      <h2 id="c10-textbooks">10.3 Open Textbooks, Open Research, and Open Data</h2>
      <p>Beyond OER, there are other dimensions of openness in education:</p>
      <ul>
        <li><strong>Open textbooks</strong> are peer-reviewed textbooks that are freely available online. Several high-quality open textbooks now exist in many subject areas, covering most undergraduate courses.</li>
        <li><strong>Open access research</strong> makes academic publications freely available. This is particularly important for students and researchers in developing countries who cannot afford journal subscriptions.</li>
        <li><strong>Open data</strong> makes research data publicly available for others to use and analyse. This is transforming many research fields and also creates rich opportunities for data-based learning activities.</li>
      </ul>

      <h2 id="c10-implications">10.4 The Implications of Open for Course and Program Design</h2>
      <p>The availability of open content has profound implications for teaching. If students can access most academic content freely online, the value of the instructor shifts from being a provider of content to being a guide who helps students navigate, evaluate, and make sense of content. This puts a premium on teaching skills — facilitation, coaching, feedback, assessment — rather than subject expertise alone.</p>
      <p>Open content also enables more personalised learning. Students can access materials at their own pace, at a level appropriate to their prior knowledge, in formats that suit their learning preferences. This allows instructors to focus class time on activities that genuinely benefit from human interaction.</p>
    `
  },
  {
    id: 'ch11',
    label: 'Chapter 11',
    type: 'chapter',
    title: 'Ensuring Quality Teaching in a Digital Age',
    excerpt: 'Provides nine concrete steps to quality teaching in a digital age, from deciding how you want to teach through to evaluating and innovating, with practical guidance at each step.',
    takeaways: [
      'Quality is defined here as: teaching methods that successfully help learners develop the knowledge and skills they will require in a digital age.',
      'Formal national and institutional quality assurance processes do not guarantee quality teaching and learning — they focus on processes before actual teaching and often ignore the affective or personal aspects of learning.',
      'New technologies and the needs of learners in a digital age require a re-thinking of traditional campus-based teaching, especially where it has been based mainly on the transmission of knowledge.',
      'It is important to determine the most appropriate mode of delivery, based on teaching philosophy, the needs of students, the demands of the discipline, and the resources available.',
      'It is best to work in a team — blended and online learning require a range of skills that most instructors are unlikely to have alone.',
    ],
    content: `
      <h2 id="c11-quality">11.1 What Do We Mean by Quality?</h2>
      <p>Quality in teaching is not just about following prescribed processes. It is ultimately about whether students are learning effectively. For the purposes of this book, quality is defined as: <em>teaching methods that successfully help learners develop the knowledge and skills they will require in a digital age.</em></p>
      <p>This definition puts the focus squarely on learning outcomes, not on the inputs and processes that many quality assurance systems focus on.</p>

      <h2 id="c11-steps">11.2 Nine Steps to Quality Teaching in a Digital Age</h2>
      <p>The following nine steps provide a practical framework for designing and delivering high-quality teaching in a digital age:</p>
      <ol>
        <li>Decide how you want to teach</li>
        <li>Decide what kind of course or program</li>
        <li>Work in a team</li>
        <li>Build on existing resources</li>
        <li>Master the technology</li>
        <li>Set appropriate learning goals</li>
        <li>Design course structure and learning activities</li>
        <li>Communicate, communicate, communicate</li>
        <li>Evaluate and innovate</li>
      </ol>

      <h2 id="c11-step1">11.3 Step One: Decide How You Want to Teach</h2>
      <p>Before making any decisions about technology or mode of delivery, you need to be clear about your philosophy of teaching. What do you believe about the nature of knowledge in your subject? What do you believe about how students learn? What kind of relationship do you want to have with your students? The answers to these questions should drive all subsequent decisions.</p>

      <h2 id="c11-step3">11.5 Step Three: Work in a Team</h2>
      <p>High-quality online and blended learning requires a range of skills that most individual instructors do not have: instructional design, web design, video production, technical support, and student support. Working with a team — even a small one — allows each person to focus on what they do best and leads to better results.</p>

      <h2 id="c11-step8">11.10 Step Eight: Communicate, Communicate, Communicate</h2>
      <p>Communication is one of the most important factors in the success of any online or blended course. Students need to know what is expected of them, when and how to contact the instructor, how they are doing, and what to do if they run into problems. Regular, clear communication from the instructor — through announcements, feedback on assignments, and active participation in discussion forums — is strongly associated with student satisfaction and success.</p>

      <h2 id="c11-step9">11.11 Step Nine: Evaluate and Innovate</h2>
      <p>No course is perfect first time. Building in systematic evaluation — through student feedback, analysis of learning data, and reflection on your own teaching — and then making improvements is essential for quality. Innovation should be driven by evidence of what works, not by enthusiasm for new technologies.</p>
    `
  },
  {
    id: 'ch12',
    label: 'Chapter 12',
    type: 'chapter',
    title: 'Supporting Teachers and Instructors in a Digital Age',
    excerpt: 'Examines what institutions need to do to support quality teaching in a digital age. Covers professional development, learning technology support, team teaching, conditions of employment, and institutional strategy.',
    takeaways: [
      'There is increasing pressure from employers, learners, and educators for graduates to develop the knowledge and skills needed in a digital age.',
      'The knowledge and skills needed include: knowledge management, IT knowledge, inter-personal communication, independent and lifelong learning skills, collaborative learning, and flexibility.',
      'Developing such knowledge and skills requires moving away from information transmission to greater student engagement, learner-centred teaching, and new methods of assessment.',
      'A much wider range of modes of delivery is needed to respond to the increasing diversity of student needs.',
      'Teachers need to know about research into teaching and learning, theories of learning, and the characteristics of different technologies — supported by their institution.',
    ],
    content: `
      <h2 id="c12-realistic">12.1 Getting Real About Teaching in a Digital Age</h2>
      <p>Teaching well in a digital age is demanding. It requires not only subject expertise, but also expertise in instructional design, in the use of technology, and in facilitating learning at a distance. Many instructors are expected to develop all these skills on their own, without adequate support. This is unrealistic and leads to poor quality online learning.</p>
      <p>Institutions have a responsibility to provide the support that instructors need to teach well. This means not just providing technology, but providing training, instructional design support, technical support, and recognition for the time that good online teaching requires.</p>

      <h2 id="c12-development">12.2 The Development and Training of Teachers</h2>
      <p>Most instructors in higher education have no formal training in teaching. They were hired for their subject expertise and learn to teach by imitating how they themselves were taught. This approach has severe limitations in a digital age, where the demands on instructors are changing rapidly.</p>
      <p>Effective professional development for teaching in a digital age needs to be:</p>
      <ul>
        <li>Practical — focused on helping instructors solve real problems in their teaching</li>
        <li>Ongoing — not just one-off training events</li>
        <li>Peer-supported — learning from colleagues who are also grappling with these challenges</li>
        <li>Evidence-based — drawing on what research tells us about effective teaching and learning</li>
      </ul>

      <h2 id="c12-team">12.5 Team Teaching</h2>
      <p>For larger or more complex courses, team teaching can be highly effective. A team might include subject matter experts, an instructional designer, a media producer, and student support staff. Each person brings specialist expertise, and together they can create learning experiences that no individual instructor could create alone.</p>
      <p>Team teaching also benefits students, who get access to a wider range of perspectives and expertise. And it benefits instructors, who can share the workload and learn from each other.</p>

      <h2 id="c12-strategy">12.6 An Institutional Strategy for Teaching in a Digital Age</h2>
      <p>Individual instructors cannot transform teaching and learning in a digital age on their own. Institutional leadership and strategy are essential. Key elements of an effective institutional strategy include:</p>
      <ul>
        <li>A clear vision for teaching and learning in a digital age</li>
        <li>Investment in the infrastructure and support needed for quality online and blended learning</li>
        <li>Recognition and reward for excellence in teaching</li>
        <li>Policies that support innovation and risk-taking in teaching</li>
        <li>Quality assurance processes that focus on learning outcomes</li>
        <li>A culture of continuous improvement and sharing of good practice</li>
      </ul>
    `
  }
];

// ── SPECIAL PAGES ──
const specialPages = {
  app1: {
    title: 'Appendix 1: Building an Effective Learning Environment',
    type: 'appendix',
    content: `
      <p>Chapters 1 to 12 provide a set of guidelines for teaching in a digital age. These guidelines though will not operate in a vacuum. Both teachers and learners are faced with a rapidly changing world, with new technology, new teaching approaches and external pressures. This appendix attempts to place these guidelines within a pragmatic set of conditions — what constitutes an effective learning environment — to provide a stable but flexible context within which the guidelines outlined in this book can be applied.</p>

      <h2 id="a1-what">A.2 What is a Learning Environment?</h2>
      <blockquote>'Learning environment refers to the diverse physical locations, contexts, and cultures in which students learn. Since students may learn in a wide variety of settings, such as outside-of-school locations and outdoor environments, the term is often used as a more accurate or preferred alternative to classroom, which has more limited and traditional connotations. The term also encompasses the culture of a school or class — its presiding ethos and characteristics, including how individuals interact with and treat one another — as well as the ways in which teachers may organise an educational setting to facilitate learning.'<br><em>— The Glossary of Educational Reform</em></blockquote>

      <h2 id="a1-components">A.3–A.8 Key Components of a Learning Environment</h2>
      <p>An effective learning environment has a number of different components, which will vary depending on context and the epistemology that drives teaching:</p>
      <ul>
        <li><strong>Learner characteristics</strong> — understanding who your students are, their prior knowledge, circumstances, and needs</li>
        <li><strong>Managing content</strong> — how subject matter is structured, presented, and made accessible</li>
        <li><strong>Developing skills</strong> — the activities and experiences that help learners develop the skills they need</li>
        <li><strong>Learner support</strong> — the academic, technical, and pastoral support available to students</li>
        <li><strong>Resources</strong> — the human, technological, and financial resources available</li>
        <li><strong>Assessment of learning</strong> — the methods used to evaluate whether learning is occurring</li>
      </ul>

      <h2 id="a1-foundation">A.9 Building the Foundation of Good Design</h2>
      <p>A good learning environment does not happen by accident. It requires deliberate design, drawing on an understanding of how students learn, what they need to succeed, and what resources are available. The aim is to create an environment that is flexible enough to accommodate the diversity of student needs, while providing enough structure to support students who need it.</p>
      <p>The key is to start with learners and their needs, and to work outwards from there to decisions about content, activities, resources, and assessment. Technology should be chosen to serve this design, not the other way around.</p>
    `
  },
  app2: {
    title: 'Appendix 2: Questions to Guide Media Selection and Use',
    type: 'appendix',
    content: `
      <p>The questions below should be used in conjunction with Chapter 8, and address a real context that you may be facing, such as designing a new course. It is recommended that you work through each question systematically, possibly making notes of your answers. After the first few times of working through the questions, you will be able to be less systematic and quicker in making decisions, but these questions should always be in your head when making decisions about media for teaching.</p>

      <h2 id="a2-students">S: Who are your students?</h2>
      <ol>
        <li>What is the mandate or policy of your institution, department or programme with respect to access? How will students who do not have access to a chosen technology be supported?</li>
        <li>What are the likely demographics of the students you will be teaching?</li>
        <li>If your students are to be taught at least partly off campus, to which technologies are they likely to have convenient and regular access at home or work?</li>
        <li>If they are to be taught at least partly on campus, what is your or your department's policy regarding students' access to learning technologies in class?</li>
        <li>What digital skills do you expect your students to have before they start the programme?</li>
        <li>What prior approaches to learning are the students likely to bring? How suitable are these to the way you need to teach the course?</li>
      </ol>

      <h2 id="a2-ease">E: Ease of use</h2>
      <ol start="7">
        <li>How intuitively easy to use is the technology you are considering, both by students and by yourself?</li>
        <li>How reliable is the technology?</li>
        <li>How easy is it to maintain and up-grade the technology?</li>
        <li>Is the company providing the critical hardware or software stable and likely to survive the next two years?</li>
        <li>Do you have adequate technical and professional support?</li>
        <li>How fast developing is this subject area? Which technology will best support regular changes to materials?</li>
        <li>What are the risks in using this technology?</li>
      </ol>

      <h2 id="a2-cost">C: What is the cost in money and time?</h2>
      <ol start="14">
        <li>Which media are likely to take a lot of your time to develop?</li>
        <li>How much time do you spend preparing lectures? Could that time be better spent preparing learning materials?</li>
        <li>Is there a possibility of extra funding for innovative teaching or technology applications?</li>
        <li>What kind of help can you get from instructional designers and media professionals?</li>
        <li>What open educational resources could be used for this course?</li>
      </ol>

      <h2 id="a2-teaching">T: What are the teaching and learning requirements?</h2>
      <ol start="19">
        <li>What are the most important learning objectives for your course? Which media will best support those objectives?</li>
        <li>How much emphasis should there be on interaction? Which media best support the type of interaction needed?</li>
        <li>What teaching methods are you planning to use? Which media best support those methods?</li>
        <li>To what extent is the subject matter abstract or concrete, conceptual or procedural?</li>
      </ol>

      <h2 id="a2-interaction">I: What kinds of interaction does the technology enable?</h2>
      <ol start="23">
        <li>Does the technology enable you to do something educationally that you cannot do without it?</li>
        <li>How well does the technology support student–student interaction?</li>
        <li>How well does the technology support student–instructor interaction?</li>
        <li>Does the technology enable learners to interact with content in ways that are not possible otherwise?</li>
      </ol>

      <h2 id="a2-org">O: What are the organisational issues?</h2>
      <ol start="27">
        <li>Does your institution or department have a policy on the use of the technology you are considering?</li>
        <li>What are the intellectual property implications of creating materials in or for this technology?</li>
        <li>Does the technology fit well with your other teaching, or will it require you to redesign your whole course?</li>
      </ol>

      <h2 id="a2-networking">N: What are the networking requirements?</h2>
      <ol start="30">
        <li>What networking capabilities are needed for this technology?</li>
        <li>Do all your students have access to adequate Internet connections for this technology to work well for them?</li>
      </ol>

      <h2 id="a2-security">S: What are the security and privacy issues?</h2>
      <ol start="32">
        <li>Where does the student data collected by this technology reside? Who has access to it?</li>
        <li>What are the legal requirements in your jurisdiction with respect to student data and privacy?</li>
        <li>Can students be required to use a commercial technology that collects their personal data?</li>
      </ol>
    `
  },
  app3: {
    title: 'Appendix 3: Online Learning Quality Standards, Organisations and Research',
    type: 'appendix',
    content: `
      <p>The following is a selected list of quality standards, organisations, and research relevant to online learning and teaching in a digital age.</p>

      <h2 id="a3-canada">Canada</h2>
      <ul>
        <li>Barker, K. (2001) <a href="http://futured.com/form/englishhome.html" target="_blank" rel="noopener">Creating quality guidelines for online education and training</a>. Vancouver BC: Canadian Association for Community Education</li>
        <li>BC Ministry of Education (2010) <a href="http://www.bced.gov.bc.ca/dist_learning/docs/dl_standards.pdf" target="_blank" rel="noopener">Standards for K-12 Distributed Learning in British Columbia v3.0</a></li>
      </ul>

      <h2 id="a3-usa">USA</h2>
      <ul>
        <li><a href="http://www.qmprogram.org/rubric" target="_blank" rel="noopener">Quality Matters</a> — a peer review programme for online and blended courses</li>
        <li><a href="https://onlinelearningconsortium.org" target="_blank" rel="noopener">Online Learning Consortium (OLC)</a> — quality scorecard and research</li>
      </ul>

      <h2 id="a3-uk">UK</h2>
      <ul>
        <li>JISC (2009) <a href="http://www.jisc.ac.uk/publications/programmerelated/2009/effectivepracticedigitalage.aspx" target="_blank" rel="noopener">Effective Practice in a Digital Age</a></li>
        <li>JISC (2004) <a href="http://www.jisc.ac.uk/media/documents/publications/effectivepracticeelearning.pdf" target="_blank" rel="noopener">Effective Practice with e-Learning</a></li>
      </ul>

      <h2 id="a3-europe">Europe</h2>
      <ul>
        <li><a href="http://www.icde.org/en/resources/reports/reports_2010/Examining+Quality+Culture.b7C_wlLYWe.ips" target="_blank" rel="noopener">European Open Quality Initiative (OPAL)</a></li>
        <li><a href="http://efquel.org/" target="_blank" rel="noopener">European Foundation for Quality in e-Learning (EFQUEL)</a> — with the UNIQUe quality assurance certificate</li>
      </ul>

      <h2 id="a3-col">Commonwealth of Learning</h2>
      <ul>
        <li><a href="http://www.col.org/QualityMS" target="_blank" rel="noopener">Quality Assurance Microsite</a></li>
        <li><a href="http://www.col.org/PSQuality" target="_blank" rel="noopener">Perspectives on Distance Education: Towards a Culture of Quality</a></li>
        <li><a href="http://www.col.org/QAToolkit_HE" target="_blank" rel="noopener">Quality Assurance Toolkit: Higher Education</a></li>
      </ul>

      <h2 id="a3-international">International</h2>
      <ul>
        <li><a href="http://www.epprobate.com/" target="_blank" rel="noopener">epprobate</a> — an international quality label for courseware, with reviewers and partners in over 30 countries</li>
        <li><a href="http://www.jisc.ac.uk/" target="_blank" rel="noopener">JISC</a> — the UK university IT network organisation with an excellent e-learning programme</li>
      </ul>
    `
  },
  app4: {
    title: 'Appendix 4: Independent Commissioned Reviews',
    type: 'appendix',
    content: `
      <h2 id="a4-process">The Independent Review Process</h2>
      <p>Usually, before publishing an academic book or a textbook, commercial publishers will seek independent reviews at two stages of the process: when an author submits a proposal for a book, and then when the first complete draft is sent to the publisher. Although this lengthy approval and review process can be very frustrating for an author, it is part of the quality control process, which is one reason why books count so much in the academic tenure and promotion process.</p>

      <h2 id="a4-commercial">Commercial versus Open Publishing</h2>
      <p>This book is somewhat different from most textbooks. It was written from scratch for a different market — faculty and instructors rather than students — and it is not part of the BC government's open textbook project. Although BCcampus offered essential technical services, they were not responsible for editing or reviewing the book.</p>
      <p>Three independent reviews were obtained, and these reviews were published without changes as part of the book. This is consistent with the spirit of open publishing and provides transparency about the quality assurance process.</p>

      <h2 id="a4-criteria">Criteria for Selecting Reviewers</h2>
      <p>In approaching potential reviewers, the following criteria were used:</p>
      <ul>
        <li><strong>Independence</strong> — reviewers who had not been closely associated with the author during his 40 years working in the field</li>
        <li><strong>Qualified or experienced in the subject domain</strong> — experts in digital teaching and learning, instructional design, online learning or open education</li>
        <li><strong>Faculty perspective</strong> — at least one reviewer who is a mainline faculty member interested in teaching and learning from a faculty or instructor perspective</li>
        <li><strong>Willingness and availability</strong> — the amount of work involved in reviewing a 500-page textbook is significant</li>
      </ul>

      <h2 id="a4-guidelines">Guidelines for the Review</h2>
      <p>The following guidelines, adapted from those used by BCcampus for external reviewers of open textbooks, were sent to each reviewer:</p>
      <ol>
        <li>To what extent is the book successful in meeting the needs of its primary market (faculty and instructors)?</li>
        <li>Does the book meet the requirements of a scholarly work? Is it research and evidence-based, and does it provide a critical analysis of the key issues in the field?</li>
        <li>Does it provide evidence-based, practical guidelines that instructors can apply in their teaching?</li>
        <li>Is it well-written, clearly organised, and accessible?</li>
        <li>Are there important topics or perspectives that are missing or inadequately covered?</li>
        <li>Are the examples and case studies relevant and illuminating?</li>
        <li>How does the book compare with other comparable works in the field?</li>
        <li>Is there anything in the book that you consider to be incorrect, misleading, or outdated?</li>
      </ol>
    `
  },
  bibliography: {
    title: 'Bibliography',
    type: 'bibliography',
    content: `
      <p>Adamson, C. (2012) <a href="http://www.online-educa.com/OEB_Newsportal/learning-in-a-vuca-world-how-knowledge-workers-learn-to-innovate/" target="_blank" rel="noopener">Learning in a VUCA world</a>, <em>Online Educa Berlin News Portal</em>, November 13</p>
      <p>Anderson, L. and Krathwohl, D. (eds.) (2001). <em>A Taxonomy for Learning, Teaching, and Assessing: A Revision of Bloom's Taxonomy of Educational Objectives</em> New York: Longman</p>
      <p>Anderson, T. (ed.) (2008) <a href="http://www.aupress.ca/index.php/books/120146#" target="_blank" rel="noopener"><em>The Theory and Practice of Online Learning</em></a> Athabasca AB: Athabasca University Press</p>
      <p>Anderson, T., Rourke, L., Garrison, R., & Archer, W. (2001) Assessing teaching presence in a computer conferencing context <em>Journal of Asynchronous Learning Networks</em>, Vol. 5, No.2</p>
      <p>Bates, A. (1981) 'Some unique educational characteristics of television and some implications for teaching or learning' <em>Journal of Educational Television</em> Vol. 7, No.3</p>
      <p>Bates, A. (1995) <em>Teaching, Open Learning and Distance Education</em> London/New York: Routledge</p>
      <p>Bates, A.W. (2005) <em>Technology, e-Learning and Distance Education</em> London/New York: Routledge</p>
      <p>Bates, A. and Poole, G. (2003) <em>Effective Teaching with Technology in Higher Education: Foundations for Success</em> San Francisco: Jossey-Bass</p>
      <p>Bates, A. and Sangrà, A. (2011) <em>Managing Technology in Higher Education</em> San Francisco: Jossey–Bass/John Wiley and Co</p>
      <p>Bayne, S. (2014) <em>Teaching, Research and the More-than-Human in Digital Education</em> Oxford UK: EDEN Research Workshop</p>
      <p>Biggs, J. (1999) <em>Teaching for Quality Learning at University</em> Buckingham: Open University Press</p>
      <p>Bloom, B. S. (1956) <em>Taxonomy of educational objectives: The classification of educational goals</em> Handbook 1: Cognitive domain. New York: Longman</p>
      <p>Clark, R.E. (1983) Reconsidering research on learning from media <em>Review of Educational Research</em> Vol. 53, No.4 (pp. 445-459)</p>
      <p>Cormier, D. (2008) Rhizomatic Education: Community as Curriculum <em>Innovate: Journal of Online Education</em> Vol. 4 No.5</p>
      <p>Downes, S. (2012) Connectivism and connective knowledge 2012. <a href="http://www.downes.ca/post/58676" target="_blank" rel="noopener">http://www.downes.ca/post/58676</a></p>
      <p>Garrison, D.R. and Anderson, T. (2003) <em>E-learning in the 21st Century</em> London/New York: RoutledgeFalmer</p>
      <p>Gardner, H. (1983) <em>Frames of Mind: The Theory of Multiple Intelligences</em> New York: Basic Books</p>
      <p>Harasim, L. (2012) <em>Learning Theory and Online Technologies</em> New York/London: Routledge/Taylor and Francis</p>
      <p>Koumi, J. (1994) Media comparisons and deployment: a practitioner's view <em>British Journal of Educational Technology</em> Vol.25, No.1 (pp. 41-57)</p>
      <p>Kolb, D.A. (1984) <em>Experiential Learning: Experience as the Source of Learning and Development</em> Englewood Cliffs NJ: Prentice Hall</p>
      <p>Oblinger, D. and Oblinger, J. (eds.) (2005) <a href="http://www.educause.edu/educatingthenetgen/" target="_blank" rel="noopener"><em>Educating the Net Gen</em></a> Boulder CO: EDUCAUSE</p>
      <p>OECD (2013) <a href="http://skills.oecd.org/OECD_Skills_Outlook_2013.pdf" target="_blank" rel="noopener"><em>OECD Skills Outlook 2013: First Results from the Survey of Adult Skills</em></a> Paris: OECD</p>
      <p>Piaget, J. (1929) <em>The Child's Conception of the World</em> London: Routledge and Kegan Paul</p>
      <p>Pratt, D. D. (1998) <em>Five Perspectives on Teaching in Adult and Higher Education</em> Malabar FL: Krieger</p>
      <p>Ramsden, P. (1992) <em>Learning to Teach in Higher Education</em> London: Routledge</p>
      <p>Siemens, G. (2005) Connectivism: A learning theory for the digital age <em>International Journal of Instructional Technology and Distance Learning</em> Vol. 2, No.1</p>
      <p>Vygotsky, L. (1978) <em>Mind in Society</em> Cambridge MA: Harvard University Press</p>
      <p>Wenger, E. (1998) <em>Communities of Practice: Learning, Meaning and Identity</em> Cambridge: Cambridge University Press</p>
    `
  }
};

// ── RENDER HOME ──
function renderCards() {
  const grid = document.getElementById('chapters-grid');
  grid.innerHTML = chapters.map((ch, i) => `
    <article class="chapter-card" role="listitem" tabindex="0"
      onclick="showChapter(${i})"
      onkeydown="if(event.key==='Enter'||event.key===' ')showChapter(${i})"
      aria-label="Read: ${ch.title}">
      <div class="chapter-num" aria-hidden="true">${i + 1}</div>
      <div class="card-type ${ch.type}">${ch.label}</div>
      <h2 class="chapter-title">${ch.title}</h2>
      <p class="chapter-excerpt">${ch.excerpt}</p>
      <span class="card-read" aria-hidden="true">Read</span>
    </article>
  `).join('');
}

// ── BUILD TOC ──
function buildTOC(contentHTML) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(`<div>${contentHTML}</div>`, 'text/html');
  const headings = doc.querySelectorAll('h2');
  if (headings.length === 0) return '';
  const items = Array.from(headings).map(h => {
    const id = h.id || h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    return `<li><a href="#${id}">${h.textContent}</a></li>`;
  }).join('');
  return `<div class="article-toc" aria-label="Table of contents"><p class="toc-label">Contents</p><ul class="toc-list">${items}</ul></div>`;
}

// ── BUILD TAKEAWAYS ──
function buildTakeaways(items) {
  if (!items || items.length === 0) return '';
  const list = items.map(t => `<li>${t}</li>`).join('');
  return `<div class="takeaways-box"><h3>Key Takeaways</h3><ol>${list}</ol></div>`;
}

// ── SHOW CHAPTER ──
function showChapter(index) {
  const ch = chapters[index];
  const prev = chapters[index - 1];
  const next = chapters[index + 1];

  const navButtons = `
    ${prev ? `<button class="article-nav-btn" onclick="showChapter(${index - 1})">
      <span class="nav-dir">← Previous</span>
      <span class="nav-title">${prev.title}</span>
    </button>` : '<div></div>'}
    ${next ? `<button class="article-nav-btn right" onclick="showChapter(${index + 1})">
      <span class="nav-dir">Next →</span>
      <span class="nav-title">${next.title}</span>
    </button>` : ''}
  `;

  const takeaways = buildTakeaways(ch.takeaways);
  const toc = buildTOC(ch.content);

  document.getElementById('article-view').innerHTML = `
    <div class="article-header">
      <div class="article-header-inner">
        <span class="article-tag">${ch.label}</span>
        <h1 class="article-title">${ch.title}</h1>
        <div class="article-divider" aria-hidden="true"></div>
      </div>
    </div>
    <div class="article-layout">
      <div>
        ${takeaways}
        <div class="article-body" id="main-content">${ch.content}</div>
        <nav class="article-nav" aria-label="Chapter navigation">${navButtons}</nav>
      </div>
      ${toc}
    </div>
  `;

  switchToArticle();
  document.title = `${ch.title} — Teaching in a Digital Age`;
}

// ── SHOW SPECIAL PAGE ──
function showPage(key) {
  const page = specialPages[key];
  if (!page) return;
  const toc = buildTOC(page.content);
  const tagClass = page.type === 'appendix' ? 'appendix' : page.type === 'bibliography' ? 'bibliography' : '';
  const tagLabel = page.type === 'appendix' ? 'Appendix' : page.type === 'bibliography' ? 'Bibliography' : 'Page';

  document.getElementById('article-view').innerHTML = `
    <div class="article-header">
      <div class="article-header-inner">
        <span class="article-tag ${tagClass}">${tagLabel}</span>
        <h1 class="article-title">${page.title}</h1>
        <div class="article-divider" aria-hidden="true"></div>
      </div>
    </div>
    <div class="article-layout">
      <div>
        <div class="article-body" id="main-content">${page.content}</div>
      </div>
      ${toc}
    </div>
  `;

  switchToArticle();
  document.title = `${page.title} — Teaching in a Digital Age`;
}

function switchToArticle() {
  document.getElementById('home-view').style.display = 'none';
  const av = document.getElementById('article-view');
  av.classList.remove('visible');
  av.classList.add('visible');
  document.getElementById('back-btn').classList.add('visible');
  window.scrollTo({ top: 0, behavior: 'instant' });
  setTimeout(() => av.focus(), 50);
}

function showHome() {
  document.getElementById('home-view').style.display = '';
  document.getElementById('article-view').classList.remove('visible');
  document.getElementById('back-btn').classList.remove('visible');
  document.title = 'Teaching in a Digital Age';
  window.scrollTo({ top: 0, behavior: 'instant' });
}

// ── INIT ──
renderCards();
