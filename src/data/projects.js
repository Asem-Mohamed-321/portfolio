
import me from "../assets/me.jpg";
import atsMain from "../assets/projects/ats/ats.png"
import ats2 from "../assets/projects/ats/ats2.png"
import ats3 from "../assets/projects/ats/ats3.png"

import coinMain from "../assets/projects/coin/coin1.png"
import coin2 from "../assets/projects/coin/coin2.png"
import coin3 from "../assets/projects/coin/coin3.png"
import coin4 from "../assets/projects/coin/coin4.png"

import ecommMain from "../assets/projects/ecomm/ecomm2.png"
import ecomm2 from "../assets/projects/ecomm/ecomm3.png"

import dbMain from "../assets/projects/dbms/db1.png"
import db2 from "../assets/projects/dbms/db2.png"
import db3 from "../assets/projects/dbms/db3.png"
import db4 from "../assets/projects/dbms/db4.png"



export const projects = [
    {
      mainImage : [atsMain,ats2,ats3],
      projectName : 'ATS-Bridge',
      preview :"CV parsing and job board system with user, company, and admin portals.",
      desc : `The project implements a user and company management system that allows:
- Users to register, log in, and parse cv, get cv score
- Companies to register, manage their profiles, and post job descriptions
- Admins to manage user activities and moderate job postings`,
      skills : ['ReactJs','NestJs','MongoDB'],
      link : 'https://github.com/Asem-Mohamed-321/ITI-graduation-project',
    },
    {
      mainImage : [coinMain,coin2,coin3,coin4],
      projectName : 'CoinPulse-website',
      preview : "A responsive crypto tracker that displays real-time market data using WebSockets and live APIs.",
      desc : `This project is a web application created as part of our training at ITI to practice clint-side technologies.
      A responsive web application that tracks the cryptocurrency market in real-time using live APIs & WebSockets inspired by platforms like CoinCap & CoinMarketCap.`,
      skills : ['Html','CSS','Js','webSockets'],
      link : 'https://github.com/Asem-Mohamed-321/CoinPulse-website',
    },
    {
      mainImage : [ecommMain,ecomm2],
      projectName : 'Furniture e-commerce',
      preview : "Full-stack e-commerce app with cart, blog management, user profiles, and pagination.",
      desc : `A simple e-commerce built using Angular.js and JSON Server (with json-server-auth) as a mock backend. (fully client side until now)

✨ Features :
🔐 Products – view products, add to favorite, and add to Cart
📝 Products Management – Create, view, and delete blog posts
👤 User Profiles – Edit and customize user page
♾️ Pagination`,
      skills : ['AngularJs','ExpressJs','MongoDb'],
      link : 'https://github.com/Asem-Mohamed-321/angular-e-commerce-with-backend'
    },
    {
      mainImage : [dbMain,db2,db3,db4],
      projectName : 'Database Management System (DBMS)',
      preview : "A simplified yet functional DBMS implemented in Bash scripting.",
      desc : `The Bash Shell Script DBMS is designed to:

- Allow users to store and retrieve data on their hard disk.
- Simulate database functionality through directories and files.
- Provide a user-friendly CLI menu for interaction.
Additionally, the project includes a graphical user interface (GUI) using Zenity, making it more accessible and visually appealing.

This project demonstrates how Bash scripting can be used to manage data, offering CRUD (Create, Read, Update, Delete) operations in a database-like environment.`,
      skills : ['Linux','Bash sctipt'],
      link : 'https://github.com/Asem-Mohamed-321/angular-e-commerce-with-backend'
    
    }
  ]