/**
 * Define the Course and Assignment concepts using the constructor functions
 */


// course constructor with attributes to be set
function Course(courseName, instructor, creditHours, assignments) {

    // set all attributes
    this.courseName = courseName;
    this.instructor = instructor;
    this.creditHours = creditHours;
    this.assignments = assignments;

    this.courseInfo = function () {  // print func for course copied from plain objects js
        console.log('Course: ' + this.courseName + 
                    ' | Instructor: ' + this.instructor + 
                    ' | Credit Hours: ' + this.creditHours);
        console.log('Assignments >>>');
        for (let a of this.assignments)
            a.printAssignment();
    }


}


function Assignment(title, dueDate) {  // assignment constructor
    this.title = title;  // assign title 
    this.dueDate = dueDate;  // assign due date

    this.printAssignment = function () {  // print function for assignment taken from plain objects js
        console.log('   Title: ' + this.title + ' | Due Date: ' + this.dueDate);
    }
}

// create the objects using the constructor functions

// create all the assignment objects with the attributes
let a1 = new Assignment('Project Proposal','Jan 15');
let a2 = new Assignment('Midterm Report','Feb 20');
let a3 = new Assignment('Final Report','Mar 30');
let a4 = new Assignment('Presentation','Apr 10');


// then create the course objects and pass the assignment objects as arguments 
// to initiate each object with the correct attributes
let c1 = new Course("Software Engineering", "Dr. Pepper", 3, [a1, a2]);
let c2 = new Course("Data Science", "Dr. Evil", 6, [a3, a4]);

// now print each course with the course information method that displays
// the formatted messages properly as expected 
c1.courseInfo();
c2.courseInfo();

