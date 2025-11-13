$(function() {
    // 헤더 스크롤 이벤트
    $(window).on('scroll', function() {
        const scrollTop=$(this).scrollTop();

        if (scrollTop>50) {
            $('#header').addClass('on');
        } else {
            $('#header').removeClass('on');
        }
    });


    // 메뉴 버튼 클릭
    $(".menuBtn").on("click", function() {
        if (window.innerWidth < 1200) {
            if ($(".menu").is(":animated")) return false;
            const currentRight = $(".menu").css("right");
            if (currentRight === '0px' || currentRight === '0') {
                $(".menu").animate({right: "-80%"}, 400);
            } else {
                $(".menu").animate({right: "0"}, 400);
            }
            $(".menu-modal").fadeIn(400);        } else {
            // PC 메뉴
            if ($(".menu").is(":visible")) {
                $(".menu").slideUp(400);
                $(".menuBtn").attr("src", 'img/menu-icon.svg');
                $("#header").removeClass("menu-open");
            } else {
                $(".menu").slideDown(400);
                $('.menuBtn').attr('src', 'img/close.svg');
                $('#header').addClass("menu-open");
            }
            $(".menu-modal").hide();
        }
    });

    // 메뉴 닫기 버튼
    $(".closeBtn").on("click", function() {
        if (window.innerWidth < 1200) {
            $(".menu").animate({right: "-80%"}, 400);
            $(".menu-modal").fadeOut(300);
        } else {
            $(".menu").slideUp(400);
            $(".menu-modal").hide();
        }
        $(".menu .menu-list .sub-menu").slideUp(400);
        $(".menu .menu-list .main-wrapper i").removeClass("xi-angle-up active").addClass("xi-angle-down");
    });


    // 메뉴 서브메뉴
    $(".menu .menu-list .main-wrapper").on("click", function(e) {
        if (window.innerWidth < 1200) {
            e.preventDefault();

            const $submenu = $(this).next(".sub-menu");
            const $icon = $(this).find("i");

            if ($submenu.is(":visible")) {
                $submenu.stop().slideUp(400);
                $icon.removeClass("xi-angle-up active").addClass("xi-angle-down");
            } else {
                $(".menu .menu-list .sub-menu").stop().slideUp(400);
                $(".menu .menu-list .main-wrapper i").removeClass("xi-angle-up active").addClass("xi-angle-down");

                $submenu.stop().slideDown(400);
                $icon.removeClass("xi-angle-down").addClass("xi-angle-up active");
            }
        }
    });

    // 메뉴 모달 클릭 시 메뉴 닫기
    $(".menu-modal").on("click", function() {
        if (window.innerWidth < 1200) {
            $(".menu").animate({right: '-80%'}, 400);
            $(".menu-modal").fadeOut(400);
        } else {
            $(".menu").slideUp(400);
            $(".menu-modal").hide();
        }
    });

    // 브랜드 슬라이더
    let brandCurrentSlide = 0;
    let brandAutoSlide;
    let isPlaying = true;
    const brandTotalSlides = $('.brand-slide').length;

    function showBrandSlide(index) {
        if (index >= brandTotalSlides) brandCurrentSlide = 0;
        else if (index < 0) brandCurrentSlide = brandTotalSlides - 1;
        else brandCurrentSlide = index;

        // 슬라이드 이동
        $('.brand-container').css('transform', `translateX(-${brandCurrentSlide * 25}%)`);

        // 인디케이터 업데이트
        $('.brand-indicators .indicator').removeClass('active');
        $('.brand-indicators .indicator').eq(brandCurrentSlide).addClass('active');
    }

    // 자동 슬라이드 시작 함수
    function startBrandAutoSlide() {
        if (isPlaying) {
            brandAutoSlide = setInterval(() => {
                showBrandSlide(brandCurrentSlide + 1);
            }, 3000);
        }
    }

    // 자동 슬라이드 정지 함수
    function stopBrandAutoSlide() {
        clearInterval(brandAutoSlide);
    }

    // 인디케이터 클릭 이벤트
    $('.brand-indicators .indicator').on('click', function() {
        const index = $(this).index();
        showBrandSlide(index);
    });

    $('.slide-controls .xi-angle-left').on('click', function() {
        showBrandSlide(brandCurrentSlide - 1);
    });

    $('.slide-controls .xi-angle-right').on('click', function() {
        showBrandSlide(brandCurrentSlide + 1);
    });

    $('.slide-controls .xi-pause').on('click', function() {
        if (isPlaying) {
            stopBrandAutoSlide();
            $(this).removeClass('xi-pause').addClass('xi-play');
            isPlaying = false;
        } else {
            startBrandAutoSlide();
            $(this).removeClass('xi-play').addClass('xi-pause');
            isPlaying = true;
        }
    });

    // 자동 슬라이드 시작
    startBrandAutoSlide();

    // 슬라이더에 마우스 오버 시 자동 슬라이드 정지
    $('.brand-slider').on('mouseenter', function() {
        stopBrandAutoSlide();
    }).on('mouseleave', function() {
        if (isPlaying) {
            startBrandAutoSlide();
        }
    });

    // 리사이즈 시 브랜드 슬라이더 재초기화
    function initBrandSlider() {
        showBrandSlide(brandCurrentSlide);
    }

    
    
    
    // 리사이즈 핸들러 함수들
    function handleResize() {
        const windowWidth = window.innerWidth;
        
        // 메뉴 상태 초기화
        if (windowWidth >= 1200) {
            $(".menu").css({
                display: 'none',
                right: '',
                top: '-100vh'
            });
            $(".menu-modal").hide();
            $(".menu .menu-list .sub-menu").show();
        } else {
            $('.menu').css({
                display: '',
                right: '-80%',
                top: ''
            });
            $(".menu-modal").hide();
            $(".menu .menu-list .sub-menu").hide();
            $(".menu .menu-list .main-wrapper i").removeClass("xi-angle-up active").addClass("xi-angle-down");
        }

        // 메인 이미지 업데이트
        updateMainVisual();

        // PC 메뉴 드롭다운 재초기화
        pcMenuDropdownInit();        // 뉴스 애니메이션 재초기화
        initNewsAnimation();

        // 브랜드 슬라이더 재초기화
        initBrandSlider();

        // 브랜드 슬라이더 재초기화
        initBrandSlider();
    }

    // 디바운스 함수
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // 윈도우 리사이즈 이벤트 (디바운스 적용)
    $(window).on('resize', debounce(handleResize, 100));    
    
      // pc 메뉴 드롭다운 함수
    function pcMenuDropdownInit() {
        if (window.innerWidth >= 1200) {
            // PC 드롭다운 활성화
            $('.pc-menu .pc-menu-container ul > li').off('mouseenter mouseleave').hover(
                function() {
                    // 마우스 올리면 해당 서브메뉴만
                    $(this).find('.pc-sub, .pc-sub-wide').stop(true, true).slideDown(200);
                    $("#header").addClass("submenu-open");
                },
                function() {
                    // 마우스 나가면 해당 서브메뉴만
                    $(this).find('.pc-sub, .pc-sub-wide').stop(true, true).slideUp(200);
                    $("#header").removeClass("submenu-open");
                }
            );
        } else {
            // 모바일 해제 및 숨김
            $('.pc-menu .pc-menu-container ul > li').off('mouseenter mouseleave');
            $('.pc-sub, .pc-sub-wide').hide();
        }
    }

    // 초기 실행
    pcMenuDropdownInit();



    // 메인 비주얼 텍스트 애니메이션
    $('.main-overlay-txt span').addClass('active');
    // pc 메인 이미지 변경 함수
    function updateMainVisual() {
        if (window.innerWidth >= 1200) {
            $('.main-img .main-visual').attr('src', 'img/main_backpc.png');
        } else {
            $('.main-img .main-visual').attr('src', 'img/main_back01.png');
        }
    }

    // 초기 실행
    updateMainVisual();


    // esg 애니메이션
    $(window).on("scroll", function() {
        const esgTop = $(".esg-section").offset().top;
        const winBottom = $(window).scrollTop() + $(window).height();

        if (winBottom > esgTop + 100) {
            $(".esg-section .esg-text01").addClass("active");
            $(".esg-section .esg-text02").addClass("active");
            $(".esg-section .esg-text03").addClass("active");
            $(".esg-section .esg-btn").addClass("active");
        }
    });
    $(window).trigger('scroll');

    // 뉴스 애니메이션 초기화 함수
    function initNewsAnimation() {
        if (window.innerWidth > 1200) {
            $(window).off('scroll.news').on('scroll.news', function() {
                const newsTop = $(".news-section").offset().top;
                const winBottom = $(window).scrollTop() + $(window).height();

                if (winBottom > newsTop + 100) {
                    $('.news-section .news-wrapper .news-list').addClass("active");
                }
            });
        } else {
            $(window).off('scroll.news');
        }
    }

    // 초기 실행
    initNewsAnimation();
    $(window).trigger('scroll');

    // 애니메이션 완료 후 hover
    $('.news-list').on("animationend", function() {
        $(this).addClass('animated');
    });

    // top 버튼
    // 스크롤 시 버튼 보이기/숨기기
    $(window).on('scroll', function() {
        const scrollTop=$(this).scrollTop();

        if (scrollTop>300) {
            $(".topBtn").fadeIn(300);
        } else {
            $(".topBtn").fadeOut(300);
        }
    });

    const $topBtn=$(".topBtn button");

    $topBtn.on('click', function() {
        $("html, body").animate({scrollTop: 0}, 500);
    });
});