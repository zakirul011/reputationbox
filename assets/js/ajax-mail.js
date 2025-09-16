window.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("contactForm")) {    // get the form elements defined in your form HTML above
  
    let honeypot = this.document.querySelectorAll('.nohoney')

    var form = document.getElementById("contactForm");
    var status = document.getElementById("status");

    // Success and Error functions for after the form is submitted  
    function success() {
      form.reset();
      status.classList.add("success");
      status.classList.remove("error");
      let msgAlert = status.querySelectorAll('.msg-alert')
      for (let i = 0; i < msgAlert.length; i++) {
        msgAlert[i].classList.remove('active')
      }
      msgAlert[0].classList.add('active')
    }
  
    function error() {
      status.classList.add("error");
      status.classList.remove("success");
      let msgAlert = status.querySelectorAll('.msg-alert')
      for (let i = 0; i < msgAlert.length; i++) {
        msgAlert[i].classList.remove('active')
      }
      msgAlert[1].classList.add('active')
    }  

      // handle the form submission event      
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        let indicater = true
        honeypot.forEach(input => {
          if (input.value != '') {   
            indicater = false
          }
        })
        if (indicater) {
          var data = new FormData(form);
          ajax(form.method, form.action, data, success, error);
        }else{
          success()
        }
      });

  }

  });
  
  // helper function for sending an AJAX request  
  function ajax(method, url, data, success, error) {
    var xhr = new XMLHttpRequest();
    xhr.open(method, url);
    xhr.setRequestHeader("Accept", "application/json");
    xhr.onreadystatechange = function () {
      if (xhr.readyState !== XMLHttpRequest.DONE) return;
      if (xhr.status === 200) {
        success(xhr.response, xhr.responseType);
      } else {
        error(xhr.status, xhr.response, xhr.responseType);
      }
    };
    xhr.send(data);
  }
  