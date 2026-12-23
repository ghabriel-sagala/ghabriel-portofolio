"use client";


import { motion } from "framer-motion";


import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";





const skills = [


  { name: "Next.js", level: 92, category: "Frontend" },


  { name: "React.js", level: 90, category: "Frontend" },


  { name: "TypeScript", level: 85, category: "Frontend" },


  { name: "Tailwind CSS", level: 94, category: "Frontend" },


  { name: "UI/UX Design", level: 82, category: "Frontend" },


  { name: "Laravel / PHP", level: 88, category: "Backend" },


  { name: "MySQL / Database", level: 86, category: "Backend" },


  { name: "Node.js", level: 80, category: "Backend" },




];





const skillCategories = [


  {


    title: "Frontend & UI/UX",


    subtitle: "User-facing interfaces & design",


    skills: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "UI/UX Design"],


    icon: "⚡"


  },


  {


    title: "Backend & Data",


    subtitle: "Server logic & data storage",


    skills: ["Laravel / PHP", "MySQL / Database", "Node.js"],


    icon: "⚙"


  },


  {


    title: "AI, IoT & Tools",


    subtitle: "General tools, AI and hardware",


    skills: ["JavaScript", "Machine Learning", "IoT & Arduino", "Git & GitHub", "VS Code", "Docker", "Linux", "npm/yarn"],


    icon: "🔧"


  },


];





export default function Skills() {


  const reduceMotion = useReducedMotionPreference();


  return (


    <section id="skills" className="relative py-20 sm:py-24 lg:py-32">


      <div className="shell">


        <motion.p


          className="label"


          initial={reduceMotion ? false : { opacity: 0, y: 8 }}


          whileInView={{ opacity: 1, y: 0 }}


          viewport={{ once: true, margin: "-60px" }}


          transition={{ duration: reduceMotion ? 0 : 0.5 }}


        >


          03 / Skills


        </motion.p>





        <motion.div


          className="mt-4 grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16"


          initial={reduceMotion ? false : { opacity: 0, y: 12 }}


          whileInView={{ opacity: 1, y: 0 }}


          viewport={{ once: true, margin: "-60px" }}


          transition={{ duration: reduceMotion ? 0 : 0.5, delay: 0.05 }}


        >


          <h2 className="display text-h2 text-ink">Technical Skills</h2>


          <p className="max-w-[34rem] text-jakarta text-lead leading-relaxed text-ink/50 lg:justify-self-end">


            My technical capabilities, developed through hands-on experience


            and continuous learning.


          </p>


        </motion.div>





        {/* Category grid */}


        <motion.div


          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:mt-16"


          initial={reduceMotion ? false : { opacity: 0, y: 16 }}


          whileInView={{ opacity: 1, y: 0 }}


          viewport={{ once: true, margin: "-60px" }}


          transition={{ duration: reduceMotion ? 0 : 0.5, delay: 0.1 }}


        >


          {skillCategories.map((category, index) => (


            <motion.div


              key={category.title}


              className="group rounded-lg bg-surface/30 border border-line/50 p-5 hover:border-emerald/30 hover:bg-surface/50 transition-colors duration-200 hover-lift"


              initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.97 }}


              whileInView={{ opacity: 1, y: 0, scale: 1 }}


              viewport={{ once: true, margin: "-60px" }}


              transition={{ duration: reduceMotion ? 0 : 0.4, delay: 0.15 + index * 0.05 }}


              whileHover={reduceMotion ? undefined : { y: -4 }}


            >


              <div className="flex items-start gap-3">


                <span className="shrink-0 rounded-sm bg-emerald/10 p-1.5 text-emerald/80" aria-hidden="true">


                  {category.icon}


                </span>


                <dt className="font-mono text-[12px] text-ink/70">{category.title}</dt>


              </div>


              <dd className="mt-4">


                <ul className="flex flex-col gap-1.5">


                  {category.skills.map((skill) => (


                    <li


                      key={skill}


                      className="flex items-center gap-2 text-jakarta text-[0.9375rem] text-ink/60"


                    >


                      <span className="h-1.5 w-1.5 rounded-full bg-deep" aria-hidden="true" />


                      {skill}


                    </li>


                  ))}


                </ul>


              </dd>


            </motion.div>


          ))}


        </motion.div>





        {/* Proficiency bars */}


        <motion.div


          className="mt-16 grid gap-8 lg:mt-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20"


          initial={reduceMotion ? false : { opacity: 0, y: 16 }}


          whileInView={{ opacity: 1, y: 0 }}


          viewport={{ once: true, margin: "-60px" }}


          transition={{ duration: reduceMotion ? 0 : 0.5, delay: 0.2 }}


        >


          <h3 className="display text-[1.75rem] leading-[1.15] text-ink">


            Proficiency Level


          </h3>





          <ul className="flex flex-col gap-5">


            {skills.slice(0, 6).map((skill, index) => (


              <motion.li


                key={skill.name}


                className="flex flex-col gap-1"


                initial={reduceMotion ? false : { opacity: 0, y: 6, scale: 0.97 }}


                whileInView={{ opacity: 1, y: 0, scale: 1 }}


                viewport={{ once: true, margin: "-60px", amount: 0.3 }}


                transition={{ duration: reduceMotion ? 0 : 0.35, delay: 0.22 + index * 0.04 }}


              >


                <div className="flex items-baseline justify-between gap-4">


                  <span className="text-jakarta text-[0.9375rem] text-ink/80">


                    {skill.name}


                  </span>


                  <motion.span


                    className="num text-[12px] text-ink/40"


                    initial={{ opacity: 0 }}


                    whileInView={{ opacity: 1 }}


                    viewport={{ once: true, margin: "-60px", amount: 0.3 }}


                    transition={{ duration: reduceMotion ? 0 : 0.3, delay: 0.22 + index * 0.04 + 0.3 }}


                  >


                    {skill.level}%


                  </motion.span>


                </div>


                <div


                  className="h-[4px] w-full overflow-hidden rounded-full bg-surface/50"


                  aria-hidden="true"


                >


                  <motion.span


                    className="relative block h-full rounded-full bg-gradient-to-r from-emerald-600 via-emerald-400 to-teal-300 shadow-[0_0_16px_rgba(16,185,129,0.45)]"


                    initial={{ width: 0 }}


                    whileInView={{ width: `${skill.level}%` }}


                    viewport={{ once: true, margin: "-60px", amount: 0.3 }}


                    transition={{


                      duration: reduceMotion ? 0 : 0.8,


                      delay: reduceMotion ? 0 : 0.3,


                      ease: [0.22, 1, 0.36, 1],


                    }}


                  >


                    {/* Shimmer effect */}


                    <motion.span


                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"


                      animate={reduceMotion ? {} : {


                        x: ["-100%", "100%"],


                      }}


                      transition={{


                        duration: 2,


                        repeat: Infinity,


                        ease: "linear",


                      }}


                    />


                  </motion.span>


                </div>


              </motion.li>


            ))}


          </ul>


        </motion.div>


      </div>


    </section>


  );


}