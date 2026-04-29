
    let moviesData = [];

//  Header
      document.addEventListener('DOMContentLoaded', function() {
        let navigation = document.querySelector('.navigation-menu');
        let header = document.querySelector('.page-header');
        let sideNav = document.querySelector('.side-nav-container');
        let navWidth = navigation.offsetWidth;
        
        header.style.marginLeft = -navWidth + 'px';
        sideNav.style.left = '0px';
        
       
        document.querySelector('.nav-toggle-btn').addEventListener('click', function() {
          let navItems = document.querySelectorAll('.navigation-menu li');
          let menuIcon = document.querySelector('.fa-align-justify');
          
          if (header.style.marginLeft === '0px') {
            header.style.marginLeft = -navWidth + 'px';
            sideNav.style.left = '0px';
            menuIcon.classList.toggle('fa-times');
            
            navItems.forEach(function(item) {
              item.style.opacity = '0';
              item.style.paddingTop = '500px';
            });
          } else {

            header.style.marginLeft = '0px';
            sideNav.style.left = navWidth + 'px';
            menuIcon.classList.toggle('fa-times');
            

            document.querySelector('.navigation-menu .nav-item-1').style.opacity = '1';
            document.querySelector('.navigation-menu .nav-item-1').style.paddingTop = '25px';
            
            setTimeout(function() {
              document.querySelector('.navigation-menu .nav-item-2').style.opacity = '1';
              document.querySelector('.navigation-menu .nav-item-2').style.paddingTop = '25px';
            }, 200);
            
            setTimeout(function() {
              document.querySelector('.navigation-menu .nav-item-3').style.opacity = '1';
              document.querySelector('.navigation-menu .nav-item-3').style.paddingTop = '25px';
            }, 400);
            
            setTimeout(function() {
              document.querySelector('.navigation-menu .nav-item-4').style.opacity = '1';
              document.querySelector('.navigation-menu .nav-item-4').style.paddingTop = '25px';
            }, 600);
            
            setTimeout(function() {
              document.querySelector('.navigation-menu .nav-item-5').style.opacity = '1';
              document.querySelector('.navigation-menu .nav-item-5').style.paddingTop = '25px';
            }, 800);
            
            setTimeout(function() {
              document.querySelector('.navigation-menu .nav-item-6').style.opacity = '1';
              document.querySelector('.navigation-menu .nav-item-6').style.paddingTop = '25px';
            }, 1000);
          }
        });
      });

      

    // Regex

      let nameInput = document.getElementById("contactName");
      let emailInput = document.getElementById("contactEmail");
      let phoneInput = document.getElementById("contactPhone");
      let ageInput = document.getElementById("contactAge");
      let passwordInput = document.getElementById("contactPassword");
      let rePasswordInput = document.getElementById("contactRePassword");
      let nameAlert = document.getElementById("nameAlert");
      let emailAlert = document.getElementById("emailAlert");
      let phoneAlert = document.getElementById("phoneAlert");
      let ageAlert = document.getElementById("ageAlert");
      let passwordAlert = document.getElementById("passwordAlert");
      let rePasswordAlert = document.getElementById("rePasswordAlert");

      function validateName() {
        let nameRegex = /^[a-zA-Z0-9]+$/;

        if (!nameRegex.test(nameInput.value)) {
          nameAlert.style.display = "block";
          return false;
        } else {
          nameAlert.style.display = "none";
          return true;
        }
      }

      function validateEmail() {
        let emailRegex = /^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/;
        if (!emailRegex.test(emailInput.value)) {
          emailAlert.style.display = "block";
          return false;
        } else {
          emailAlert.style.display = "none";
          return true;
        }
      }

      function validatePhone() {
        let phoneRegex = /^01[0125][0-9]{8}$/;
        if (!phoneRegex.test(phoneInput.value)) {
          phoneAlert.style.display = "block";
          return false;
        } else {
          phoneAlert.style.display = "none";
          return true;
        }
      }

      function validateAge() {
        let ageRegex = /^([1-9][0-9]|100)$/;
        if (!ageRegex.test(ageInput.value)) {
          ageAlert.style.display = "block";
          return false;
        } else {
          ageAlert.style.display = "none";
          return true;
        }
      }

      function validatePassword() {
        let passwordRegex = /^(?=.*[a-z])(?=.*[0-9])(?=.{8,})/;
        if (!passwordRegex.test(passwordInput.value)) {
          passwordAlert.style.display = "block";
          return false;
        } else {
          passwordAlert.style.display = "none";
          return true;
        }
      }

      function validateRePassword() {
        if (passwordInput.value === rePasswordInput.value && passwordInput.value !== "") {
          rePasswordAlert.style.display = "none";
          return true;
        } else {
          rePasswordAlert.style.display = "block";
          return false;
        }
      }

      nameInput.addEventListener("keyup", validateName);
      emailInput.addEventListener("keyup", validateEmail);
      phoneInput.addEventListener("keyup", validatePhone);
      ageInput.addEventListener("keyup", validateAge);
      passwordInput.addEventListener("keyup", validatePassword);
      rePasswordInput.addEventListener("keyup", validateRePassword);

//    Movies 

      function fetchMovies() {
        var httpRequest = new XMLHttpRequest();
        httpRequest.open("GET", "https://api.themoviedb.org/3/movie/now_playing?api_key=7cb4bb9756e642b03f899210397044aa");
        httpRequest.send();
        httpRequest.addEventListener("readystatechange", function() {
          if (httpRequest.readyState === 4 && httpRequest.status === 200) {
            moviesData = JSON.parse(httpRequest.responseText).results;
            renderMovies();
          }
        });
      }

      fetchMovies();

      function renderMovies() {
        let moviesHTML = "";
        for (let i = 0; i < moviesData.length; i++) {
          moviesHTML += `<div class="col-md-6 col-lg-4 my-3 shadow">
            <div class="movie-card shadow rounded position-relative overflow-hidden">
              <div class="poster-container">
                <img
                  src="https://image.tmdb.org/t/p/w500${moviesData[i].poster_path}"
                  class="img-fluid rounded"/>
                <div class="movie-overlay d-flex align-items-center">
                  <div class="movie-info p-0">
                    <h2>${moviesData[i].original_title}</h2>
                    <p>${moviesData[i].overview}</p>
                    <p>rate: ${moviesData[i].vote_average}</p>
                    <p>${moviesData[i].release_date}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>`;
        }
        document.getElementById("moviesContainer").innerHTML = moviesHTML;
      }

      let searchInput = document.getElementById("searchInput");
      searchInput.onkeyup = function () {
        let searchResultsHTML = "";
        let searchTerm = searchInput.value;
        for (let i = 0; i < moviesData.length; i++) {
          if (moviesData[i].original_title.toLowerCase().includes(searchTerm.toLowerCase())) {
            searchResultsHTML += `<div class="col-md-6 col-lg-4 my-3 shadow">
              <div class="movie-card shadow rounded position-relative overflow-hidden">
                <div class="poster-container">
                  <img
                    src="https://image.tmdb.org/t/p/w500${moviesData[i].poster_path}"
                    class="img-fluid rounded"/>
                  <div class="movie-overlay d-flex align-items-center">
                    <div class="movie-info p-0">
                      <h2>${moviesData[i].original_title}</h2>
                      <p>${moviesData[i].overview}</p>
                      <p>rate: ${moviesData[i].vote_average}</p>
                      <p>${moviesData[i].release_date}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>`;
          }
        }
        document.getElementById("searchResults").innerHTML = searchResultsHTML;
      };

      let globalSearch = document.getElementById("searchAllMovies");
      function fetchMoviesByKeyword(keyword) {
        var searchRequest = new XMLHttpRequest();
        searchRequest.open("GET", "https://api.themoviedb.org/3/search/movie?query=" + keyword + "&api_key=7cb4bb9756e642b03f899210397044aa&language=en-US&include_adult=false");
        searchRequest.send();
        searchRequest.addEventListener("readystatechange", function() {
          if (searchRequest.readyState === 4 && searchRequest.status === 200) {
            moviesData = JSON.parse(searchRequest.responseText).results;
            console.log(moviesData);
            renderMovies();
          }
        });
      }

      globalSearch.onkeyup = function() {
        fetchMoviesByKeyword(globalSearch.value);
      };

      // Items
      document.querySelector('.nav-link-1').addEventListener('click', function() {
        let request1 = new XMLHttpRequest();
        request1.open("GET", "https://api.themoviedb.org/3/movie/now_playing?api_key=7cb4bb9756e642b03f899210397044aa");
        request1.send();
        request1.addEventListener("readystatechange", function() {
          if (request1.readyState === 4 && request1.status === 200) {
            moviesData = JSON.parse(request1.responseText).results;
            renderMovies();   
          }
        });
      });

      document.querySelector('.nav-link-2').addEventListener('click', function() {
        let request2 = new XMLHttpRequest();
        request2.open("GET", "https://api.themoviedb.org/3/movie/popular?api_key=7cb4bb9756e642b03f899210397044aa");
        request2.send();
        request2.addEventListener("readystatechange", function() {
          if (request2.readyState === 4 && request2.status === 200) {
            moviesData = JSON.parse(request2.responseText).results;
            renderMovies();   
          }
        });
      });

      document.querySelector('.nav-link-3').addEventListener('click', function() {
        let request3 = new XMLHttpRequest();
        request3.open("GET", "https://api.themoviedb.org/3/movie/top_rated?api_key=7cb4bb9756e642b03f899210397044aa");
        request3.send();
        request3.addEventListener("readystatechange", function() {
          if (request3.readyState === 4 && request3.status === 200) {
            moviesData = JSON.parse(request3.responseText).results;
            renderMovies();   
          }
        });
      });

      document.querySelector('.nav-link-4').addEventListener('click', function() {
        let request4 = new XMLHttpRequest();
        request4.open("GET", "https://api.themoviedb.org/3/trending/all/day?api_key=7cb4bb9756e642b03f899210397044aa");
        request4.send();
        request4.addEventListener("readystatechange", function() {
          if (request4.readyState === 4 && request4.status === 200) {
            moviesData = JSON.parse(request4.responseText).results;
            renderMovies();   
          }
        });
      });

      document.querySelector('.nav-link-5').addEventListener('click', function() {
        let request5 = new XMLHttpRequest();
        request5.open("GET", "https://api.themoviedb.org/3/movie/upcoming?api_key=7cb4bb9756e642b03f899210397044aa");
        request5.send();
        request5.addEventListener("readystatechange", function() {
          if (request5.readyState === 4 && request5.status === 200) {
            moviesData = JSON.parse(request5.responseText).results;
            renderMovies();   
          }
        });
      });
