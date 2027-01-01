/************************************/
function CalculateAirportAirLineReport_asq() {
  prepareInterviewData_asq();
  CalculateDOOP_asq(); //add DOOP to quota list 

  var daily_plan_data_temp;
  var row;
  daily_plan_data_temp = [];
  daily_plan_data_temp.length = 0;
  
  total_completed_asq = 0;
  total_quota_completed_asq = 0;

  //check what not belong to quota data
  var found_temp = 0;
  var not_in_quota_list =[];
  for (i = 0; i < interview_data_asq.length; i++) 
  {
    total_completed_asq = total_completed_asq +   parseInt(interview_data_asq[i].Completed_of_interviews);
    found_temp = 0;
    for (j = 0; j < time_of_day_origin_quota_asq.length; j++) 
    {
      if (time_of_day_origin_quota_asq[j].Time_of_Day_Origin.toUpperCase() == interview_data_asq[i].Time_of_Day_Origin.toUpperCase()) 
      { 
        found_temp = 1;
      }
    }
    if (found_temp==0) not_in_quota_list.push(interview_data_asq[i]);
  }
  console.log("ASQ - not_in_quota_list: ", not_in_quota_list);

  //Dest_Airline related
  for (i = 0; i < time_of_day_origin_quota_asq.length; i++) {
    //debug only
    if (time_of_day_origin_quota_asq[i].Time_of_Day_Origin == "IB-MAD")
    {
      //console.log("daily_plan_data_asq[i]: ", airline_quota_asq[i]);
    }

    row = time_of_day_origin_quota_asq[i];
    row.Completed = 0;
    for (j = 0; j < interview_data_asq.length; j++) {
      if (row.Time_of_Day_Origin.toUpperCase() == interview_data_asq[j].Time_of_Day_Origin.toUpperCase()) 
      { 
        row.Completed = row.Completed  + parseInt(interview_data_asq[j].Completed_of_interviews);
      }
    }

    row.Difference = row.Completed -  row.Quota;
    row.Difference_percent =(100*(row.Difference/row.Quota)).toFixed(1);
    row.Prioritisation_score = row.Difference_percent*row.Difference/100;

    row.Completed_percent =(100*(row.Completed/row.Quota)).toFixed(0);
    // "Quota Completed?" column and filter.
    row.Quota_Completed = row.Completed >= row.Quota ? "Yes" : "No";

    if ( row.Difference > 0) { //over quota
      total_quota_completed_asq = total_quota_completed_asq +row.Quota*1;
    }
    else { //<= 0
      if (row.Completed) {
        total_quota_completed_asq = total_quota_completed_asq + row.Completed*1;
      }
    }
  }

  //Airline related
  for (i = 0; i < airline_quota_asq.length; i++) {
    row = airline_quota_asq[i];
    row.Airline_Completed = 0;
    for (j = 0; j < interview_data_asq.length; j++) {
      if (row.Airline.toUpperCase() == interview_data_asq[j].Airline.toUpperCase()) 
      { 
        row.Airline_Completed = row.Airline_Completed  + parseInt(interview_data_asq[j].Completed_of_interviews);
      }
    }
    row.Airline_Difference = row.Airline_Completed -  row.Quota;
    row.Airline_Completed_percent =(100*(row.Airline_Completed/row.Quota)).toFixed(0);
  }

  //Dest related
  for (i = 0; i < dest_quota_asq.length; i++) {
    row = dest_quota_asq[i];
    row.Dest_Completed = 0;
    for (j = 0; j < interview_data_asq.length; j++) {
      if (row.Dest.toUpperCase() == interview_data_asq[j].Dest.toUpperCase()) 
      { 
        row.Dest_Completed = row.Dest_Completed  + parseInt(interview_data_asq[j].Completed_of_interviews);
      }
    }
    row.Dest_Difference = row.Dest_Completed -  row.Quota;
    row.Dest_Completed_percent =(100*(row.Dest_Completed/row.Quota)).toFixed(0);
  }

  //Set highlight 
  for (i = 0; i < daily_plan_data_asq.length; i++) {
    row = daily_plan_data_asq[i];

    //Dest airline 
    for (j = 0; j < time_of_day_origin_quota_asq.length; j++) {
      if (row.Time_of_Day_Origin.toUpperCase() == time_of_day_origin_quota_asq[j].Time_of_Day_Origin.toUpperCase()) 
      {
        //if ( time_of_day_origin_quota_asq[j].Difference < 0) 
        {
          row.doop = time_of_day_origin_quota_asq[j].doop;
          row.remaining_flights = time_of_day_origin_quota_asq[j].remaining_flights;
          row.Completed = time_of_day_origin_quota_asq[j].Completed;
          row.Difference = time_of_day_origin_quota_asq[j].Difference;
          row.Difference_percent = time_of_day_origin_quota_asq[j].Difference_percent;
          row.Completed_percent = time_of_day_origin_quota_asq[j].Completed_percent;
          row.Prioritisation_score = time_of_day_origin_quota_asq[j].Prioritisation_score;
          row.Quota_Completed = time_of_day_origin_quota_asq[j].Quota_Completed;
        }
      }
    }  
    
    //Airline 
    row.Airline_Difference = 0;
    row.Airline_Completed_percent = 100;

    for (j = 0; j < airline_quota_asq.length; j++) {
      if (row.AirlineCode.toUpperCase() == airline_quota_asq[j].Airline.toUpperCase()) 
      {
        //if ( airline_quota_asq[j].Difference < 0) 
        {
          row.Airline_Difference = airline_quota_asq[j].Airline_Difference;
          row.Airline_Completed_percent = airline_quota_asq[j].Airline_Completed_percent;
        }
      }
    }  

    row.Dest_Difference = 0;
    row.Dest_Completed_percent = 100;

    for (j = 0; j < dest_quota_asq.length; j++) {
      if (row.Dest.toUpperCase() == dest_quota_asq[j].Dest.toUpperCase()) 
      {
        //if ( airline_quota_asq[j].Difference < 0) 
        {
          row.Dest_Difference = dest_quota_asq[j].Dest_Difference;
          row.Dest_Completed_percent = dest_quota_asq[j].Dest_Completed_percent;
        }
      }
    } 
    
    // Spec: show all rows (Yes and No). Push every row here
    // if (row.Difference<0 ||  row.Airline_Difference<0  || row.Dest_Difference<0 ) {
    //   daily_plan_data_temp.push(row);
    // }
    daily_plan_data_temp.push(row);
  }
    
  total_completed_percent_asq = (100*(total_completed_asq/total_quota_asq)).toFixed(0);
  daily_plan_data_asq = [];
  daily_plan_data_asq.length = 0;

 //sort ascending
  daily_plan_data_temp.sort(function(a, b) {
    return parseFloat(b.Prioritisation_score) - parseFloat(a.Prioritisation_score);
  });
  for (i = 0; i < daily_plan_data_temp.length; i++) {
    row = daily_plan_data_temp[i];
    row.dest_airline_still_missing = 0;
    if ((row.Quota>=4) && (row.Completed_percent<85))
    {
      row.dest_airline_still_missing = 1;
      // row.Priority = 1;

    }
  }
  var count  = 0;
  //highlight dest_airlines or Dest or Airline
  for (i = 0; i < daily_plan_data_temp.length; i++) {
    row = daily_plan_data_temp[i];
    // row.Priority = 0;

    // highlight logic for the last month of the quarter, and for 30% of the total list.
    if ((daily_plan_data_temp[i].Difference < 0)
      ||(daily_plan_data_temp[i].Airline_Difference < 0)
      ||(daily_plan_data_temp[i].Dest_Difference < 0)
    )
    {
      row = daily_plan_data_temp[i];
      // row.Priority = 0;
      daily_plan_data_asq.push(row);
      if((count < daily_plan_data_temp.length*0.3)  //hightlight 30% of the total list
         || is_2nd_hafl_of_the_quarter_asq())       //hightlight all in the 2nd half of the quarter 
      {
        //-	Flights with a quota target less than 4 should never be red
        //-	Flights with a completion percentage of ≥85% should never be red
        if (row.dest_airline_still_missing==1) //dest_airline
        {
          count++;
          row.Priority = 1;
          row.ASQ_missing = ""; 
        }
        else 
        {
          if ((row.Airline_Quota>=4) && (row.Airline_Completed_percent<85)) //airline
          {
            //console.log("Airline_Quota: ", row.AirlineCode);
            //console.log("Airline_Completed_percent: ", row.Airline_Completed_percent);
            //only highlight if the dest_airlines this Airline belong to not hightlighted yet
            var found = 0;
            for (var k = 0; k < daily_plan_data_temp.length; k++) 
            {
              if ((daily_plan_data_temp[k].AirlineCode == row.AirlineCode) && (daily_plan_data_temp[k].dest_airline_still_missing==1)
              &&  (daily_plan_data_temp[k].Completed_percent<85)) //completed of airline-dest
              {
                found = 1;
                break;
              }
            }
            if ((found==0) && (row.Airline_Completed_percent<85)) {//airline
              count++; 
              //row.Priority = 3;
              row.ASQ_missing = row.AirlineCode + " (missing " +  row.Airline_Difference + ")";            
            }
          } 
          
          if ((row.Dest_Quota>=4) && (row.Dest_Completed_percent<85)) //Dest
          {
            //only highlight if the dest_airlines this Dest belong to not hightlighted yet
            var found = 0;
            for (var k = 0; k < daily_plan_data_temp.length; k++) 
            {
              if ((daily_plan_data_temp[k].Dest == row.Dest) && (daily_plan_data_temp[k].dest_airline_still_missing==1))
              {
                found = 1;
                break;
              }
            }
            if ((found==0) &&  (row.Dest_Completed_percent<85)) { //Dest
              count++; 
              if (is_the_last_month_of_Quarter_asq()) row.Priority = 3;
              row.ASQ_missing = row.Dest + " (missing " +  row.Dest_Difference + ")";            
            }
          }
          
        }

        if ((row.Priority == 1))
        {
          if ((row.remaining_flights <20) 
              ||(is_the_last_month_of_Quarter_asq()) //dark red hightlight in the last month of the quarter
             )
          {
            row.Priority = 2;
          }
        }

        if ((row.Priority == 3)) 
        { 
          if (is_the_last_month_of_Quarter_asq()) //normal red hightlight in the last month of the quarter
          {
            row.Priority = 1;
          }
        }
      }


    }
    else{
    daily_plan_data_asq.push(row);
    }
  }
}

function getDOOP_asq(date) //"07-02-2023"
{
  var parts = date.split("-");
  var day = parts[0];
  var Month = parts[1];
  var Year = parts[2];

  const d = new Date();
  d.setDate(day);
  d.setMonth(Month-1); //month start from 0
  d.setYear(Year);

  return d.getDay(); //Sun: 0; Sat: 6
}

function isNotThePastDate_asq(date) //"07-02-2023"
{
  var current_day_of_month =  new Date().getDate();
  var current_month =  new Date().getMonth()+1;

  var parts = date.split("-")
  var flight_day = parseInt(parts[0]);
  var Month = parseInt(parts[1]);
  
  var result = (((flight_day >= current_day_of_month) && (Month==current_month) ) || (Month>current_month));
  return (result);
}

function is_2nd_hafl_of_the_quarter_asq() //"07-02-2023"
{
  var current_day_of_month =  new Date().getDate();
  var current_month =  new Date().getMonth()+1;
  var result = false;
  
  switch(current_month) {
    case 3:
    case 6:
    case 9:
    case 12:
      result = true;
      break;   
    case 2:
    case 5:
    case 8:
    case 11:
      if (current_day_of_month>=20) result = true; 
        break;         
    default:
      result = false;
      break;
  }

  return (result);
}

function is_the_last_month_of_Quarter_asq() //"07-02-2023"
{
  var current_day_of_month =  new Date().getDate();
  var current_month =  new Date().getMonth()+1;
  var result = false;
  
  switch(current_month) {
    case 3:
    case 6:
    case 9:
    case 12:
      result = true;
      break;   
    default:
      result = false;
      break;
  }

  return (result);
}
function CalculateDOOP_asq() {
  for (var i = 0; i < time_of_day_origin_quota_asq.length; i++) {
    time_of_day_origin_quota_asq[i].doop = " ";
    time_of_day_origin_quota_asq[i].remaining_flights = 0;
    var mon =0;
    var tue =0;
    var wed =0;
    var thu =0;
    var fri =0;
    var sat =0;
    var sun =0;

    var remaining_flights = 0;
    for (var j = 0; j < this_month_flight_list_asq.length; j++) {
      if (time_of_day_origin_quota_asq[i].Time_of_Day_Origin.toUpperCase() == this_month_flight_list_asq[j].Time_of_Day_Origin.toUpperCase()) 
      {
        //get remaining_flights
        if (isNotThePastDate_asq(this_month_flight_list_asq[j].Date)) {
          remaining_flights++;
        }

        switch (getDOOP_asq( this_month_flight_list_asq[j].Date)) {
          case 0:
            sun = "7";
            break;
          case 1:
            mon = "1";
            break;
          case 2:
            tue = "2";
            break;
          case 3:
            wed = "3";
            break;
          case 4:
            thu = "4";
            break;
          case 5:
            fri = "5";
            break;
          case 6:
            sat = "6";
            break;
          default:
            break;
        }
      }
    }
    time_of_day_origin_quota_asq[i].doop =[mon, tue, wed, thu, fri, sat, sun].join('');
    time_of_day_origin_quota_asq[i].remaining_flights = remaining_flights;
  }
}

function CalculateLessFlights_asq() {
  //Special for BRU
  less_than_2_flights_list = [];
  less_than_2_flights_list.length = 0;
  less_than_6_flights_list = [];
  less_than_6_flights_list.length = 0;
 
  for (var i = 0; i < time_of_day_origin_quota_asq.length; i++) {
    var quota = time_of_day_origin_quota_asq[i];
    if (quota.remaining_flights<6) {

      for (var j = 0; j < this_month_flight_list_asq.length; j++) {
        if (quota.Time_of_Day_Origin.toUpperCase() == this_month_flight_list_asq[j].Time_of_Day_Origin.toUpperCase()) 
        {
          if (quota.Difference < 0) {
            row = this_month_flight_list_asq[j];
            row.remaining_flights  = quota.remaining_flights;
            row.Quota = quota.Quota;
            row.Completed = quota.Completed;
            row.Difference = quota.Difference;
            row.Completed_percent = quota.Completed_percent;

            less_than_6_flights_list.push(row);

            if (quota.remaining_flights<2) {
              less_than_2_flights_list.push(row);
            }
          }
        }
      }
    }
  }
  //console.log("less_than_2_flights_list: ", less_than_2_flights_list);
}

var LOCATION_AREAS_ASQ = ["T1-A/E03", "T1-A/E04", "T1-B", "T1-C", "T1-D", "T1-E", "T2"]; // display order
var EXIT_BELTS_ASQ = ["Baggage belts", "Exit", "Landside"];
var total_registered_month_asq;

function CalculateLocationReport_asq() {
  prepareLocationData_asq();

  var areas = LOCATION_AREAS_ASQ.slice();
  location_data_asq.forEach(function (r) {
    if (areas.indexOf(r.Location) < 0) areas.push(r.Location); // unknown areas are shown at the end, not dropped. for debug
  });

  var rows = areas.concat("Total").map(function (a) {
    var row = { Location: a, Interviews: 0 };
    EXIT_BELTS_ASQ.forEach(function (e) { row[e] = 0; });
    return row;
  });
  var total = rows[rows.length - 1];

  location_data_asq.forEach(function (r) {
    var n = parseInt(r.completed_interviews) || 0;
    [rows[areas.indexOf(r.Location)], total].forEach(function (row) {
      if (!(r.Exit_belt in row)) return;
      row[r.Exit_belt] += n;
      row.Interviews += n;
    });
  });

  total_registered_month_asq = total.Interviews;
  return rows;
}

// "51%", or "-" when the row has no interviews. Math.round matches location_percent.js.
function percentText_asq(part, base) {
  return base ? Math.round(100 * part / base) + "%" : "-";
}
