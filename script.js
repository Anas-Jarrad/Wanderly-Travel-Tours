 /*
           rem             1 --> 0.25       4 == 1rem 

    1-
    2-
    3-
    4- shadow 
    5- borders 

    border
    border-4 
    border-t- 
    border-b
    border-r
    border-l-

    rounded-
    rounded-sm    md   lg    xl  2xl  3xl  4xl    rounded-full 

    rounded-t   rounded-b    rounded-r   rounded-l

    // ###########################################################################

    6- flex   grid 

     flex
     grid

     flex-row   flex-col

     justify-start
     justify-center 
     justify-end 
     justify-between
     justify-around

     items-start
     items-center .......................

     gap-

     row-gap 
     col-gap 

     order-

     flex-wrap    flex-nowrap

     container

     box-border    box-content

     overflow-auto   overflow-hidden   overflow-scroll

     overflow-x-auto   overflow-y-auto  

     ##########################################################################################

        7- backgrounds


        bg-gradient-to-t   bg-gradient-to-b    bg-gradient-to-l   bg-gradient-to-r 

        from-       via-        to-

        bg-cover

        bg-contain 

        bg-center  bg-top   bg-bottom ..............

        bg-no-repeat   bg-repeat    bg-repeat-x         bg-repeat-y


        ######################################################################################

        // Responsive :       1-          2-

      
        bg   640>
        sm   640<
        md   768<
        lg   1024<
        xl   1280<
        2xl  1536<


        size-32
  <div class="flex  flex-col  gap-4  sm:flex-row">

    <div class="size-28  bg-red-500" ></div>
     <div class="size-28  bg-yellow-500  hidden  md:block" ></div>
      <div class="size-28  bg-red-950   " ></div>
       <div class="size-28  bg-green-500 hidden  md:block" ></div>
        <div class="size-28  bg-red-300" ></div>

</div>

// //////////////////////////////////

     8- Effects : 

     opacity-

     z-

     blur     
       filter   brightness   contrast 


    9- 

    cursor-pointer    cursor-default   cursor-text

     transition-all 

     duration-

     hover:cursor-pointer     active:bg---------   focus:


     10- position sizing 


     block    inline-block     inline    hidden 

     absolute relative   fixed  sticky 

     top-      bottom-    left-   right-

     w-

     min-w-

     max-w-

     w-full

     w-1/2
     w-1/4

     w-[250px]

     w-fit

     h-
     min-h
     max-h-

     flex-1


     <div class="min-h-screen   bg-red-100   p-10   space-y-10">

    <div class="grid grid-cols-4 gap-4">
        <div class="h-20 bg-white shadow  shadow-blue-300"></div>
         <div class="h-20 bg-white shadow-sm shadow-red-300"></div>
          <div class="h-20 bg-white shadow-md shadow-red-300"></div>
           <div class="h-20 bg-white shadow-lg shadow-red-300"></div>
            <div class="h-20 bg-white shadow-xl shadow-red-300"></div>
             <div class="h-20 bg-white shadow-2xl shadow-blue-300"></div>
              <div class="h-20 bg-white shadow-inner shadow-red-300"></div>
              <div class="h-20 bg-white shadow-none shadow-red-300 border"></div>
    </div>

    <div class="flex gap-4 flex-wrap">
        <div class="h-20  w-20 border"></div>
          <div class="h-20  w-20 border"></div>
            <div class="h-20  w-20 border"></div>
              <div class="h-20  w-20 border"></div>

       <div class="h-20  w-20 border rounded"></div>
          <div class="h-20  w-20 border rounded-lg"></div>
            <div class="h-20  w-20 border rounded-2xl"></div>
              <div class="h-20  w-20 border rounded-full"></div>
    </div>


    <div class="h-32  bg-gradient-to-r  from-blue-400 via-purple-400 to-pink-400  rounded-3xl">
    </div>

    <div class="h-20  w-40  bg-blue-500  opacity-50  blur" ></div>
    
    <button class="px-6 py-3  bg-gray-800 text-white  rounded-lg
        cursor-pointer select-none
        transition-all  duration-500
        hover:bg-blue-500  active:bg-red-600
    ">
          Click here
    </button>

    <div class="relative h-32  bg-gray-400">
         <div class="absolute top-2  right-2 h-16   w-16  bg-blue-500 "></div>
    </div>

    <div class="flex gap-4">
        <div class="w-1/2  h-20 bg-green-600 "></div>
        <div class="w-[300px]  h-20 bg-red-600 "></div>
    </div>

    <div class="bg-red-50  h-63 flex justify-between items-center rounded-lg">
         <div class="flex-1 p-4 bg-blue-500"></div>
         <div class="flex-auto p-4 bg-green-500"></div>
         <div class="flex-none p-4 bg-red-500"></div>
    </div>

     <div class="h-20 p-2 bg-gray-100 overflow-auto">
       Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum voluptate rem earum quasi. Consequuntur, minima asperiores, tenetur rem doloremque illum magnam odit blanditiis id, veniam rerum culpa accusamus facere vel? Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum voluptate rem earum quasi. Consequuntur, minima asperiores, tenetur rem doloremque illum magnam odit blanditiis id, veniam rerum culpa accusamus facere vel?
     </div>



</div>



 */

