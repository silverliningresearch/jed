var time_of_day_origin_quota_asq;
var airline_quota_asq;
var dest_quota_asq;

var interview_data_asq;
var today_flight_list_asq;
var this_month_flight_list_asq;
var daily_plan_data_asq;

var currentDate; //dd-mm-yyyy
var currentMonth; //mm
var currentYear;
var currentQuarter; //2023-Q1, 2023-Q2
var nextDate; //dd-mm-yyyy
var nextDateID; //yyyy-mm-dd

var currentDateID; //yyyy-mm-dd 
var download_time_asq;

var total_quota_month_asq = 300;
var total_completed_month_asq;
var total_completed_today_asq;

var total_quota_asq = 900;
var total_completed_asq;
var total_completed_percent_asq;

var total_quota_completed_asq;
var total_hard_quota_asq;

/************************************/
function initCurrentTimeVars_asq() {
  var today = new Date();

  var day = '' + today.getDate();
  var month = '' + (today.getMonth() + 1); //month start from 0;
  var year = today.getFullYear();

  if (month.length < 2) month = '0' + month;
  if (day.length < 2) day = '0' + day;

  currentDate = [day, month, year].join('-');
  currentDateID = [year, month, day].join('-');

  currentYear = year;
  currentMonth = month; //[month, year].join('-');;
  currentYearMonth = [year, month].join('-');
  currentQuarter = getQuarterFromMonth_asq(currentMonth, currentYear);

  //////////
  var tomorrow = new Date(today);
  tomorrow.setDate(today.getDate()+1);
  var tomorrowMonth = '' + (tomorrow.getMonth() + 1); //month start from 0;
  var tomorrowDay = '' + tomorrow.getDate();
  var tomorrowYear = tomorrow.getFullYear();

  if (tomorrowMonth.length < 2) tomorrowMonth = '0' + tomorrowMonth;
  if (tomorrowDay.length < 2) tomorrowDay = '0' + tomorrowDay;

  nextDate  = [tomorrowDay, tomorrowMonth, tomorrowYear].join('-');

  nextDateID  = [tomorrowYear, tomorrowMonth, tomorrowDay].join('-');


  //////////

  if (document.getElementById('year_month') && document.getElementById('year_month').value.length > 0)
  {
    if (document.getElementById('year_month').value != "current-quarter")
    {
      currentQuarter = document.getElementById('year_month').value;
    }
  }

  switch(currentYearMonth) {
    case "2026-01":
    case "2026-02":
    case "2026-03":
    default:
      total_quota_month_asq = 300; 
      break;
  }
 
  switch(currentQuarter) {
    case "2026-Q4":
    default:
      total_quota_asq = 900; 
      break;
  }
}

function getQuarterFromMonth_asq(month, year)
{
  //Input: mm, yyyy
  return year + "-Q" + Math.ceil(Number(month) / 3);
}

function notDeparted_asq(flight_time) {
  var current_time = new Date().toLocaleString('en-US', { timeZone: 'Asia/Riyadh', hour12: false});
  //15:13:27
  var current_time_value  = current_time.substring(current_time.length-8,current_time.length-6) * 60;
  current_time_value += current_time.substring(current_time.length-5,current_time.length-3)*1;

  //Time: 0805 - 24 hours
  var flight_time_value = flight_time.substring(0,2) * 60 + flight_time.substring(2,4)*1;

  var result = (flight_time_value > current_time_value);
  return (result);
}

function prepareInterviewData_asq() {
  var time_of_day_origin_quota_asq_temp = JSON.parse(Time_of_Day_Origin_quota_ASQ);
  // var airline_quota_asq_temp = JSON.parse(Airline_quota_ASQ);
  // var dest_quota_asq_temp = JSON.parse(Dest_quota_ASQ);
  var airline_quota_asq_temp = [];
  var dest_quota_asq_temp = [];
  
  var interview_data_asq_temp  = JSON.parse(interview_statistics_asq);
  var flight_list_temp  = JSON.parse(arr_flight_list_Raw);
    
  initCurrentTimeVars_asq();	
  
  //get quota data
  time_of_day_origin_quota_asq = [];
  time_of_day_origin_quota_asq.length = 0;
  for (i = 0; i < time_of_day_origin_quota_asq_temp.length; i++) {
    if (time_of_day_origin_quota_asq_temp[i].Quarter == currentQuarter)
    {
      if (time_of_day_origin_quota_asq_temp[i].Quota >=1) //BSL: >=2, not >=4 
      {
        time_of_day_origin_quota_asq.push(time_of_day_origin_quota_asq_temp[i]);
      }
    }
  }
  
  airline_quota_asq = [];
  airline_quota_asq.length = 0;
  for (i = 0; i < airline_quota_asq_temp.length; i++) {
    if (airline_quota_asq_temp[i].Quarter == currentQuarter)
    {
      airline_quota_asq.push(airline_quota_asq_temp[i]);
    }
  }

  dest_quota_asq = [];
  dest_quota_asq.length = 0;
  for (i = 0; i < dest_quota_asq_temp.length; i++) {
    if (dest_quota_asq_temp[i].Quarter == currentQuarter)
    {
      dest_quota_asq.push(dest_quota_asq_temp[i]);
    }
  }

  //get relevant interview data
  //empty the list
  interview_data_asq = [];
  interview_data_asq.length = 0;

  download_time_asq = interview_data_asq_temp[0].download_time;

  total_completed_month_asq = 0;
  total_completed_today_asq = 0;
  for (i = 0; i < interview_data_asq_temp.length; i++) {
    var interview = interview_data_asq_temp[i];
    //only get complete interview & not test
    var interview_year = interview["InterviewDate"].substring(0,4);
    var interview_month = interview["InterviewDate"].substring(5,7);//"2023-04-03 06:18:18"

    var interview_quarter = getQuarterFromMonth_asq(interview_month, interview_year);

    if ((currentQuarter == interview_quarter))
    {
      interview.InterviewEndDate = interview.InterviewDate;
      interview.Dest = interview.quota_id.slice(-3);
      interview.Time_of_Day_Origin = interview.quota_id;
      interview.Completed_of_interviews = interview["Number of interviews"];

      var n = parseInt(interview.Completed_of_interviews) || 0;
      if (interview_month == currentMonth) total_completed_month_asq += n;
      if (interview.InterviewDate.substring(0, 10) == currentDateID) total_completed_today_asq += n;
 
      interview_data_asq.push(interview);
    }
  }
  
  //prepare flight list
  //empty the list
  today_flight_list_asq = [];
  today_flight_list_asq.length = 0;
  
  this_month_flight_list_asq  = [];
  this_month_flight_list_asq.length = 0;
  
  for (i = 0; i < flight_list_temp.length; i++) {
    let flight = flight_list_temp[i];

    //for sorting: YYYY-MM-DD
    flight.DateTimeID = flight.Date.substring(6,10) +  flight.Date.substring(3,5) +  flight.Date.substring(0,2) + flight.Time;
    flight.DateID = flight.Date.substring(6,10) + "-" + flight.Date.substring(3,5) + "-" +  flight.Date.substring(0,2);

    flight.Date_Time = flight.Time;

    // 3-hour timeband from Time ("0520" -> "03:00 to 05:59-BKK"), same format as quota file
    var h = Math.floor(parseInt(String(flight.Time).padStart(4, "0").substring(0, 2), 10) / 3) * 3;
    flight.Time_of_Day_Origin = String(h).padStart(2, "0") + ":00 to " + String(h + 2).padStart(2, "0") + ":59-" + flight.Dest;

    // var parts =  row.Time_of_Day_Origin.split("-");
    // flight.Timeband = parts[0];
    // flight.Origin = parts[1] + " (" + row.DestName + " - " + row.Country + ")";

    //currentMonth: 02-2023
    //flight.Date: 08-02-2023
    var day_of_month = parseInt(flight.Date.substring(0,2));
    if ((is_the_last_month_of_Quarter_asq() && day_of_month <=22) //from 2025 Q1, the last day is 22nd
    || !is_the_last_month_of_Quarter_asq())
    { 
      if (currentQuarter ==  getQuarterFromMonth_asq(flight.Date.substring(3,5), flight.Date.substring(6,10))) 
      { 
        this_month_flight_list_asq.push(flight);
      }	
      //only get today & not departed flight
      if (((currentDateID == flight.DateID) && notDeparted_asq(flight.Time))
          || (nextDateID == flight.DateID)
        )
      { 
        flight.Date_Time = flight.Date.substring(6,10) + flight.Date.substring(3,5) + flight.Date.substring(0,2) + flight.Time;
        //flight.Date_Time = flight.Time;
        today_flight_list_asq.push(flight);
      }
    }			   
  }
  
    //add quota data
    //empty the list
  daily_plan_data_asq = [];
  daily_plan_data_asq.length = 0;

  for (i = 0; i < today_flight_list_asq.length; i++) {
    let flight = today_flight_list_asq[i];

    for (j = 0; j < time_of_day_origin_quota_asq.length; j++) {
      let quota = time_of_day_origin_quota_asq[j];
      if ((quota.Time_of_Day_Origin == flight.Time_of_Day_Origin) )
      {
        flight.Quota = quota.Quota;
       }
    }
    
    for (j = 0; j < airline_quota_asq.length; j++) {
      let quota = airline_quota_asq[j];
      if ((quota.Airline == flight.AirlineCode))
      {
        flight.Airline_Quota = quota.Quota;
       }
    }

    for (j = 0; j < dest_quota_asq.length; j++) {
      let quota = dest_quota_asq[j];
      if ((quota.Dest == flight.Dest))
      {
        flight.Dest_Quota = quota.Quota;
       }
    }

    if (flight.Quota>0) {
      //special for BER
      var hide_routes = ["99-999"];

      var hide_dest = ["999"];

      if (!hide_routes.includes(flight.AirlineCode + "-" + flight.Dest))
      {
       if (!hide_dest.includes(flight.Dest)) // from 2026-Q1
        {
          //if (flight.Dest == "AGP")  // testing
          daily_plan_data_asq.push(flight);
        }
      }
    }
  }
}
// interview point by terminal area from the Registration survey
var location_data_asq;
var registration_download_time_asq;

function prepareLocationData_asq() {
  var location_count_temp = JSON.parse(location_count);

  registration_download_time_asq = location_count_temp.length ? location_count_temp[0].download_time : "";
  location_data_asq = location_count_temp.filter(function (r) {
    return r.Year == currentYear && r.Month == currentMonth;
  });
}
