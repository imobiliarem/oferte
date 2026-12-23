const DCLogic=React.Component;
const POZE={"inima-roz": "inima-roz.webp", "inima-bleu": "inima-bleu.webp", "regal-roz": "regal-roz.webp", "regal-mov": "regal-mov.webp", "regal-albastru": "regal-albastru.webp", "inimi-rosii": "inimi-rosii.webp", "curcubeu": "curcubeu.webp", "maroniu": "maroniu.webp", "ursuleti": "ursuleti.webp", "zmeurici": "zmeurici.webp", "baby": "baby.jpg", "laila": "laila.jpg", "mamaia": "mamaia.jpg", "om-regal-roz": "om-regal-roz.jpg", "om-puf-roz": "om-puf-roz.jpg", "om-curcubeu": "om-curcubeu.jpg"};
const CUV1="M569 251C553 248 546 236 544 209C543 198 543 195 541 194C538 191 537 192 528 205C514 224 507 229 495 229C482 229 470 219 460 201C450 182 448 183 445 205C442 224 435 234 423 239C399 248 381 229 383 198C387 159 399 113 413 92C427 70 451 65 466 79C474 86 477 91 487 124C495 154 502 154 519 124C524 116 531 105 533 101C552 73 584 77 595 110C604 134 610 214 605 228C599 245 585 254 569 251zM187 246C172 240 167 229 167 206C166 184 164 183 149 199C127 224 112 227 94 211C88 205 87 203 80 189C71 170 68 170 63 190C57 212 46 224 30 223C-1 223 -7 181 15 125C32 82 50 63 72 63C93 62 102 74 111 112C116 133 117 138 121 142C127 149 133 145 147 126C169 95 180 86 196 86C227 86 238 118 233 193C231 222 225 236 211 243C205 247 193 248 187 246zM640 209C625 204 618 190 612 154C602 92 615 54 653 42C689 30 722 49 739 91C758 141 754 179 728 185C714 188 704 181 698 164C695 153 693 151 686 151C679 151 674 157 674 165C677 189 676 194 671 200C663 209 651 213 640 209zM266 202C257 200 250 193 246 183C241 166 246 108 256 82C272 40 315 23 351 44C374 58 383 83 383 128C383 172 372 193 349 193C336 194 329 185 327 168C325 154 321 149 313 151C305 153 303 156 302 170C301 183 299 189 294 194C288 202 276 205 266 202zM680 120C688 117 690 108 686 100C678 85 663 90 663 108C663 119 670 124 680 120zM323 117C331 113 332 99 325 92C319 86 310 89 306 98C299 113 310 124 323 117z",CUV2="M977 250C961 245 954 235 954 215C954 198 950 192 935 190C923 188 917 192 911 206C900 232 871 239 853 220C840 205 842 191 860 152C890 89 931 59 971 71C998 79 1013 99 1020 134C1022 148 1022 213 1020 220C1012 244 996 255 977 250zM1075 238C1065 237 1057 232 1051 223C1035 198 1026 81 1038 56C1049 36 1076 34 1088 54C1091 59 1092 66 1096 89C1100 116 1104 122 1116 122C1130 122 1134 111 1130 83C1126 53 1135 38 1156 39C1173 39 1181 48 1190 78C1204 121 1210 156 1208 176C1205 204 1194 218 1176 218C1160 218 1151 209 1145 189C1141 173 1138 169 1128 169C1116 169 1110 177 1112 192C1113 209 1113 216 1110 221C1104 233 1090 240 1075 238zM790 203C783 201 775 197 771 192C762 183 762 176 769 154C779 124 778 122 756 84C738 55 734 46 734 36C734 17 758 1 775 10C784 14 790 22 800 41C815 72 818 72 842 44C855 29 870 28 885 39C905 54 897 78 859 118C838 140 835 145 829 170C826 187 824 191 819 196C812 202 800 205 790 203zM957 156C970 150 964 124 950 127C936 129 929 150 941 155C948 159 952 159 957 156z",MASCOTA="M354 903C347 902 341 900 331 895C315 888 310 887 297 892C253 908 223 895 224 858C224 838 242 792 269 745C272 739 276 731 279 725C284 715 284 713 292 696C295 690 299 681 302 676C305 671 308 667 308 666C307 666 304 667 276 680C241 695 222 704 210 709C196 715 196 715 195 721C190 752 145 748 145 717C145 696 171 683 187 697C190 699 191 700 193 699C194 699 209 692 226 685C297 652 314 645 316 645C317 644 321 642 324 640C331 635 339 637 350 645C360 652 367 653 374 651C386 646 384 635 368 621C361 613 359 611 361 608C366 602 385 614 396 630C399 635 400 636 403 636C421 637 419 615 400 594C392 586 391 583 394 581C399 575 417 588 426 603C431 611 431 612 435 610C443 605 443 587 434 574C413 543 375 534 336 552C319 561 308 570 282 595C274 602 266 609 262 611C247 621 232 644 226 667C224 676 223 678 221 679C208 685 207 657 220 633C227 618 238 606 251 598L257 594L249 592C208 578 162 595 133 634C122 650 117 642 126 623C151 576 211 553 258 574L265 578L270 566C287 525 297 494 301 466C303 451 306 447 311 453C321 465 316 506 299 546C292 562 292 561 299 555C344 517 400 514 438 549C453 564 458 575 459 593L459 606L468 610C472 611 490 618 506 623C521 629 541 636 548 639C555 642 569 647 579 650L596 656L600 652C616 635 644 644 646 667C648 692 618 706 600 687C596 684 595 681 594 675C593 673 592 672 588 671C586 670 567 663 546 657C526 650 509 644 508 644C508 644 509 646 511 648C518 659 524 674 531 700C541 733 546 742 584 797C602 823 607 839 604 854C597 879 566 891 532 881C515 876 510 877 497 885C476 899 460 900 434 890C419 884 413 885 393 895C381 902 364 905 354 903zM375 881C378 881 385 877 390 874C411 863 420 863 447 873C462 878 473 877 486 869C507 856 517 854 536 861C569 871 590 858 581 834C581 833 573 820 563 806C530 757 524 743 513 706C506 679 501 667 494 655C491 651 488 645 486 641C482 633 481 632 474 631C471 630 464 628 459 626C452 623 449 622 448 623C445 625 438 628 435 628C432 628 432 628 432 633C430 647 409 659 397 652C395 651 395 651 393 655C385 673 361 675 338 659C333 657 320 676 311 699C306 712 301 721 286 752C252 822 241 855 247 868C253 880 267 883 285 875C306 867 319 867 336 876C351 883 363 885 375 881zM301 830C298 829 295 826 293 824C292 822 289 820 288 819C278 814 285 801 295 805C297 806 301 809 303 811C311 817 313 817 324 811C334 804 344 805 350 811C355 817 359 817 367 810C377 803 384 803 394 810C398 812 401 814 401 814C403 814 407 812 409 810C420 801 428 799 439 806C447 811 449 811 453 808C468 797 467 797 473 798C477 798 480 798 486 802C496 807 497 807 502 803C516 792 518 791 525 794C535 798 534 808 524 808C519 808 519 808 513 813C502 824 492 825 479 817C473 813 471 814 464 820C455 829 443 829 432 821C427 818 425 818 419 823C408 833 392 833 384 824C382 821 380 822 374 826C362 835 351 835 340 825C337 823 336 823 329 828C320 834 310 835 301 830zM1168 776C1163 774 1161 769 1157 754C1147 710 1128 676 1090 636L1074 618L1068 624C1046 645 1023 650 1010 637C1006 633 1006 633 998 635C983 639 970 633 967 619C967 615 967 615 960 615C936 615 930 590 947 564C952 556 952 557 948 556C943 554 939 548 937 542L935 537L932 542C906 582 844 557 844 506C844 500 844 499 842 499C837 499 830 492 826 484C815 464 821 441 845 408C857 392 861 382 861 369C862 349 876 358 876 378C876 390 871 403 857 424C840 449 836 466 844 478C847 482 847 482 850 475C853 468 859 459 862 458C867 457 868 460 865 472C857 503 865 531 884 540C904 550 922 535 930 502C934 486 941 493 941 512L941 518L946 514C956 504 960 483 955 466C952 459 953 455 955 455C961 453 969 464 973 479L975 486L978 483C991 470 992 448 980 425C973 413 973 410 978 410C984 410 995 421 1001 431C1005 438 1006 435 1006 422C1005 403 990 389 962 380C938 372 931 368 910 344C893 325 875 324 854 340C844 346 843 347 839 344C837 343 837 342 837 340C838 337 838 337 832 334C798 317 755 322 731 345C723 354 723 355 714 374C706 389 688 401 672 401C668 401 668 402 671 406C677 415 671 425 652 434C642 439 642 439 642 443C647 466 675 479 705 471C717 468 720 468 720 474C720 477 718 479 711 482C688 493 660 488 644 471C636 462 633 457 630 440C630 438 620 431 620 432C618 434 616 447 616 454C616 481 635 506 668 522C674 526 689 530 708 534C741 542 756 550 759 563C761 570 758 571 747 564C740 560 729 556 725 556C723 556 723 556 726 560C735 576 736 590 729 606C725 616 725 616 728 616C732 616 734 615 739 611C747 604 750 609 746 622C742 634 743 638 750 638C751 638 755 639 759 640C766 642 766 642 772 638C801 619 839 617 872 633C890 642 893 653 876 647C822 630 783 639 754 676C732 705 734 743 758 746C762 746 762 746 763 739C763 727 768 715 776 708C785 700 787 704 782 716C773 739 779 755 796 752C813 749 825 738 836 715C843 702 849 699 852 709C854 715 854 715 843 738C828 767 798 779 773 766C770 765 763 762 756 761C736 756 730 752 726 743C723 738 723 738 695 738C668 739 666 738 660 726C645 695 678 647 721 639C729 637 730 636 730 630C730 628 730 628 726 630C717 634 704 626 705 618C706 617 708 611 710 606C717 588 714 567 701 556C700 554 678 547 675 547C675 547 674 551 674 556C672 586 650 620 642 608C639 604 640 601 645 586C652 569 655 559 656 547L656 538L650 535C618 518 601 492 599 461L599 449L590 450C585 450 578 450 574 450C569 450 566 450 566 450C566 451 567 452 568 455C579 482 534 541 502 541C489 541 490 534 505 527C525 516 544 492 555 466C557 460 560 453 561 452C562 451 563 450 563 450C562 450 557 449 550 447C537 445 535 445 526 449C522 451 521 452 520 455C518 465 504 477 489 482C457 492 415 467 394 424C380 397 379 371 391 361C394 358 394 358 388 356C372 352 360 343 353 331C350 326 350 326 343 327C307 329 280 293 291 255C291 254 290 253 287 252C278 249 269 241 264 231C249 197 280 152 324 144C327 143 331 143 331 142C331 142 330 140 328 137C317 120 321 100 338 82C348 71 357 67 361 71C364 74 364 74 357 81C338 103 339 127 359 141C369 149 367 154 352 155C303 157 265 206 291 234C297 239 296 239 301 231C306 223 315 213 320 211C328 208 332 215 326 223C302 254 304 293 331 306C343 312 343 312 342 301C341 283 348 264 359 252C372 240 378 244 370 259C352 296 366 333 400 339C421 343 447 329 432 322C418 316 411 302 415 292C419 286 424 287 427 294C431 303 437 307 445 307C450 307 453 311 452 315C452 319 456 335 460 346C482 399 544 438 594 430C603 428 603 428 607 423C609 421 611 418 613 417C614 416 615 414 615 412C615 399 627 391 648 389C682 386 689 383 698 366C705 354 706 352 703 351C702 351 701 352 699 354C690 365 668 367 658 357C657 356 657 356 654 359C645 370 624 370 624 360C624 355 625 355 633 353C644 350 647 345 645 334C644 330 643 325 643 324C642 320 637 318 628 318C621 318 621 318 616 323C607 331 603 333 592 332C573 332 559 320 559 302C559 296 559 296 551 292C531 283 493 258 482 246C480 243 480 243 474 248C451 269 415 267 402 245C392 229 404 215 414 230C426 247 449 248 465 232C467 230 468 228 468 228C468 228 465 226 462 225C446 217 434 202 438 195C441 192 443 192 449 197C471 216 511 219 541 206C562 196 579 179 590 157C598 139 607 147 601 167C591 206 551 233 502 233L490 233L494 236C496 237 500 241 504 244C518 256 534 267 554 277L565 283L568 280C586 261 621 272 625 299C625 304 625 304 632 304C639 304 648 307 653 311L657 314L661 311C679 298 703 309 707 332C711 354 727 318 727 286C727 268 724 256 714 232C708 220 708 220 703 219C669 213 640 197 624 175C608 154 609 130 625 149C654 183 695 204 733 204C738 204 736 212 730 215C724 218 724 217 730 226C736 234 740 244 744 256C747 267 748 298 745 309C743 316 743 317 746 315C747 314 750 313 753 312C762 310 765 308 769 302C784 283 788 256 779 233C774 222 776 218 783 219C786 219 792 226 795 233C799 240 799 240 803 233C811 219 811 200 803 186C795 174 779 160 766 156C757 152 753 147 756 141C761 132 728 108 703 101C688 98 686 97 685 95C679 84 724 86 746 98C761 106 773 123 773 136C773 138 774 139 780 141C811 152 834 186 830 214C828 230 818 246 807 253C803 255 803 255 803 263C803 277 799 290 791 301L788 306L798 307C815 309 828 313 841 321C848 326 848 326 851 323C862 312 885 309 901 315C912 320 917 324 935 343C944 354 955 359 973 365C1005 375 1022 392 1026 417C1027 427 1020 446 1012 453C1008 457 1008 458 1007 464C1006 468 1006 472 1005 473C1004 476 1004 476 1013 476C1049 479 1078 502 1090 538C1096 556 1095 581 1086 597L1084 602L1089 606C1129 641 1166 703 1179 756C1182 770 1177 780 1168 776zM101 768C29 730 17 649 73 577C81 566 104 542 114 534C127 525 128 523 135 508C171 427 244 366 317 355C343 351 366 352 366 359C366 362 363 364 354 364C279 371 218 410 171 482C151 511 150 513 160 509C187 499 207 502 185 514C147 533 144 535 127 548C42 616 34 712 109 750C114 753 118 755 119 755C125 755 129 765 125 769C119 774 113 774 101 768zM330 771C328 770 324 768 323 767C321 765 318 763 315 763C308 760 306 754 311 749C315 745 325 747 334 754C340 759 343 758 358 748C367 742 378 743 389 751C394 755 396 754 403 749C415 740 422 740 435 748C443 753 443 753 450 748C464 738 467 738 479 744C488 749 488 749 496 744C503 741 505 740 507 743C511 747 508 753 497 761C491 765 484 764 475 760C466 756 465 756 460 760C450 770 437 771 426 762C422 759 418 759 413 763C401 772 391 773 378 765C370 760 370 760 363 765C351 773 340 775 330 771zM178 724C186 717 181 705 170 705C165 705 162 708 160 712C156 724 170 732 178 724zM716 726C719 723 720 723 720 715C721 699 728 684 742 665C747 659 750 655 749 654C748 652 725 654 718 656C691 665 671 692 675 713C677 727 684 728 687 716C690 705 699 694 706 694C709 694 709 693 705 704C699 719 699 722 705 726C709 729 712 729 716 726zM336 713C326 710 321 700 326 696C328 693 331 694 337 697C344 700 345 699 356 691C366 684 370 684 381 690C391 696 392 696 398 691C409 682 418 682 428 690C433 694 436 695 441 691C443 689 447 687 449 685C455 681 463 682 470 687C480 694 481 695 487 692C494 688 500 695 494 702C487 711 475 711 464 703C459 699 457 699 451 704C442 712 429 713 421 706C415 700 414 700 407 705C396 714 388 714 377 707C368 702 367 702 361 707C352 714 345 716 336 713zM626 679C633 674 633 664 626 659C617 654 608 660 608 670C608 679 618 684 626 679zM1038 623C1049 618 1065 600 1070 585C1088 539 1050 486 1002 491C996 492 995 493 992 496C987 501 981 505 976 506C971 506 971 506 970 511C968 517 962 526 957 530C950 535 951 540 958 542C961 543 961 543 975 532C986 523 990 522 991 527C992 531 989 536 978 549C957 576 951 588 957 596C961 602 968 598 989 578C1007 560 1007 560 1010 563C1014 567 1007 579 993 595C982 607 980 613 985 618C992 624 1009 613 1027 591C1035 582 1040 581 1040 588C1040 594 1036 602 1025 615C1016 626 1023 630 1038 623zM484 465C486 465 487 463 489 459C493 451 502 442 510 437L516 434L509 430C490 418 466 396 456 380C450 371 442 355 442 353C442 350 440 351 437 355C432 362 415 373 404 376C400 377 400 377 400 384C405 430 451 474 484 465zM735 448C734 445 735 442 738 442C740 442 742 445 742 446C742 450 736 451 735 448zM707 446C705 442 709 438 713 440C717 442 715 447 711 448C709 448 708 448 707 446zM691 428C688 425 691 420 695 421C697 422 698 425 697 427C696 429 693 430 691 428zM719 424C718 422 719 419 721 418C725 417 728 422 725 425C723 427 720 426 719 424zM646 408C648 406 647 404 642 404C635 402 628 409 634 412C637 413 644 411 646 408zM797 396C787 382 775 380 763 388C751 395 746 390 755 380C769 365 794 366 805 384C813 396 806 407 797 396zM575 389C558 384 543 367 541 354C540 342 549 341 555 352C563 366 572 373 586 378C598 381 599 382 600 385C600 391 587 393 575 389zM686 348C695 343 696 328 687 322C682 318 672 319 668 322C652 334 668 358 686 348zM600 317C610 313 614 302 609 294C601 281 582 281 575 294C568 309 584 324 600 317zM713 283C712 283 711 281 710 278C707 272 704 268 699 265C694 263 694 259 698 256C703 253 713 259 717 267C721 276 718 288 713 283zM583 233C580 231 581 227 584 225C597 215 624 216 624 227C624 231 622 232 617 231C611 229 602 230 593 232C589 233 585 234 585 234C585 234 584 233 583 233zM401 135C388 131 377 122 373 112C370 105 370 90 373 83C379 70 393 62 398 68C400 70 401 69 394 78C380 96 398 120 425 120C435 120 442 118 454 112C466 107 468 108 464 116C455 133 424 143 401 135zM754 89C732 67 694 60 659 71C643 76 640 77 640 72C640 64 664 51 686 48C721 43 766 66 765 88C764 96 761 97 754 89zM420 83C414 77 437 43 459 27C503 -6 563 -3 598 34L605 42L607 38C625 7 676 0 703 27C716 40 714 49 700 40C673 23 646 24 626 45C618 53 614 59 613 67C611 78 606 78 598 64C580 37 555 24 523 25C493 26 472 38 446 66C431 83 424 87 420 83z";
/* ---------- date reale de pe mamayah.ro ---------- */
const MODELE = [
  { id:'inima-roz',  nume:'Pulover alb cu inimă roz',        pret:210, puf:'#E592A8', baza:'#FAF3E6', fir:'#DF8FA6', fund:'#E39AAF', cuv:'#FFF6E8', ghem:'#E592A8' },
  { id:'inima-bleu', nume:'Pulover alb cu inimă bleu',       pret:210, puf:'#9FC0EE', baza:'#FAF3E6', fir:'#8FB0E0', fund:'#9CBAE6', cuv:'#FFF6E8', ghem:'#A9C6EE' },
  { id:'regal-roz',  nume:'Pulover „Regal Roz” cu torsadă',  pret:189, puf:'#F0C6D2', baza:'#D98792', fir:'#D07684', fund:'#D98792', cuv:'#FFE9EE', ghem:'#D98792' },
  { id:'regal-mov',  nume:'Pulover „Regal Mov” cu torsadă',  pret:189, puf:'#B4A6EE', baza:'#5F4FB8', fir:'#6E5CC8', fund:'#6352BC', cuv:'#D3C9FA', ghem:'#5F4FB8' },
  { id:'regal-albastru', nume:'Pulover „Regal Albastru” cu torsadă', pret:189, puf:'#B4CDF6', baza:'#5E72C2', fir:'#6A80CE', fund:'#6076C6', cuv:'#DCE8FF', ghem:'#5E72C2' },
  { id:'inimi-rosii', nume:'Pulover alb cu inimi roșii',     pret:210, puf:null, baza:'#F6F1EA', fir:'#C22A2E', fund:'#F6F0E6', cuv:'#C22A2E', ghem:'#C22A2E' },
  { id:'curcubeu',   nume:'Pulover „Pestriț Curcubeu”',      pret:189, puf:null, baza:'#D9574E', fir:'#D9675C', fund:'#D9574E', cuv:'#FFF6E8', ghem:'#5FA39A' },
  { id:'maroniu',    nume:'Pulover Pestriț Maroniu',         pret:189, puf:null, baza:'#BF4A2A', fir:'#C4532E', fund:'#BF4A2A', cuv:'#FFE6BC', ghem:'#BF4A2A' },
  { id:'ursuleti',   nume:'Pulover Ursuleți',                pret:189, puf:null, baza:'#CDAC76', fir:'#B98E50', fund:'#D3B27C', cuv:'#6B3521', ghem:'#CDAC76' },
  { id:'zmeurici',   nume:'Pulover Zmeurici',                pret:189, puf:null, baza:'#F0EADD', fir:'#C93853', fund:'#F3ECDF', cuv:'#C93853', ghem:'#F0EADD' }
];
const CURC = ['#D9574E','#8FB56A','#EAD06A','#4E9FA3','#5F5750','#E88A78','#6FA08E','#D9574E','#F0E3B8'];
const MARO = ['#C4482A','#A63A1E','#D9682F','#7A6426','#8A3218','#E08A3C'];
const PERECHI = [
  { nume:'Regal Roz', foto:'om-regal-roz', caine:2, a:'Fular Regal Roz', pa:'145 lei', b:'Mănuși Regale Roz', pb:'109,65 lei' },
  { nume:'Alb cu puf roz', foto:'om-puf-roz', caine:0, a:'Fular Alb cu Puf Roz', pa:'144,76 lei', b:'Mănuși Albe cu Puf Roz', pb:'109,65 lei' },
  { nume:'Pestriț Curcubeu', foto:'om-curcubeu', caine:6, a:'Fular Pestriț Curcubeu', pa:'145 lei', b:'Mănuși Pestrițe Curcubeu', pb:'109,65 lei' }
];
const MASURI = [
  { k:'gat',   nume:'Gât',            cum:'la baza gâtului, unde stă zgarda', min:18, max:56 },
  { k:'piept', nume:'Piept',          cum:'partea cea mai lată, imediat după picioarele din față', min:26, max:80 },
  { k:'spate', nume:'Spate',          cum:'de la baza gâtului la baza cozii', min:20, max:64 },
  { k:'lung',  nume:'Lungimea gâtului', cum:'de la baza craniului la baza gâtului', min:4, max:18 }
];
/* ---------- desene pe ochiuri ---------- */
const INIMA = ['.##.##.','#######','#######','.#####.','..###..','...#...'];
const URS = ['BBB.......BBB','BBBBBBBBBBBBB','BBBBBBBBBBBBB','.BBBBBBBBBBB.','.BBKBBBBBKBB.','.BBKBBBBBKBB.','.BBBWWWWWBBB.','.BBWWWKWWWBB.','.BBWWKKKWWBB.','..BBWWKWWBB..','...BBBBBBB...'];
const ZMEURA = ['...L.L...','..LLLLL..','.RLRLRLR.','RRRrRRrRR','RrRRRrRRR','RRRrRRRrR','.RRRRrRR.','..RrRRR..','...RRR...'];
const LIT = {A:'01110100011000111111100011000110001',B:'11110100011000111110100011000111110',C:'01111100001000010000100001000001111',D:'11110100011000110001100011000111110',E:'11111100001000011110100001000011111',F:'11111100001000011110100001000010000',G:'01111100001000010011100011000101111',H:'10001100011000111111100011000110001',I:'11111001000010000100001000010011111',J:'00111000100001000010000101001001100',K:'10001100101010011000101001001010001',L:'10000100001000010000100001000011111',M:'10001110111010110101100011000110001',N:'10001110011010110011100011000110001',O:'01110100011000110001100011000101110',P:'11110100011000111110100001000010000',Q:'01110100011000110001101011001001101',R:'11110100011000111110101001001010001',S:'01111100001000001110000010000111110',T:'11111001000010000100001000010000100',U:'10001100011000110001100011000101110',V:'10001100011000110001100010101000100',W:'10001100011000110101101011101110001',X:'10001100010101000100010101000110001',Y:'10001100010101000100001000010000100',Z:'11111000010001000100010001000011111'};

/* ---------- utilitare ---------- */
const hx = c => [1,3,5].map(i => parseInt(c.slice(i,i+2),16));
const mix = (a,b,t) => { const A=hx(a),B=hx(b); return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join(''); };
const dk = (c,t) => { const A=hx(c), l=(A[0]+A[1]+A[2])/765, k=l>.8?(A[2]>A[0]?[.98,.80,.46]:[.50,.68,.88]):[.80,1.12,1.0]; return '#'+A.map((v,i)=>Math.round(clamp(v*(1-t*k[i]),0,255)).toString(16).padStart(2,'0')).join(''); }, lt = (c,t) => mix(c,'#FFFFFF',t);
const rnd = n => { let x = Math.imul(n^0x5bd1e995, 0x27d4eb2d); x ^= x>>>15; x = Math.imul(x, 0x85ebca6b); x ^= x>>>13; return (x>>>0)/4294967296; };
const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
const ease = t => t<.5 ? 2*t*t : 1-Math.pow(-2*t+2,2)/2;
const mk = (w,h) => { const c=document.createElement('canvas'); c.width=Math.max(1,Math.ceil(w)); c.height=Math.max(1,Math.ceil(h)); return c; };

/* un ochi de tricot: două picioare răsucite, cu lumină și umbră */
const SPR = new Map();
function ochi(color, w, h, v) {
  const key = color+'|'+w.toFixed(2)+'|'+h.toFixed(2)+'|'+v;
  let s = SPR.get(key); if (s) return s;
  if (SPR.size > 2600) SPR.clear();
  const H = h*1.42; s = mk(w+2, H+2);
  const g = s.getContext('2d'); g.translate(1,1);
  const col = v===0 ? color : v===1 ? lt(color,.07) : dk(color,.06);
  for (const side of [0,1]) {
    g.save(); if (side) { g.translate(w,0); g.scale(-1,1); }
    g.beginPath();
    g.moveTo(.51*w,.985*H);
    g.bezierCurveTo(.36*w,.95*H,.03*w,.70*H,.015*w,.33*H);
    g.bezierCurveTo(.005*w,.10*H,.09*w,.0*H,.19*w,.015*H);
    g.bezierCurveTo(.36*w,.05*H,.51*w,.46*H,.51*w,.985*H);
    g.closePath();
    const gr = g.createLinearGradient(.02*w,.62*H,.42*w,.30*H);
    const L = side ? .16 : .30;
    gr.addColorStop(0, dk(col,.10)); gr.addColorStop(.36, lt(col,L)); gr.addColorStop(.72, col); gr.addColorStop(1, dk(col,.22));
    g.fillStyle = gr; g.fill();
    g.save(); g.clip();
    g.lineWidth = Math.max(.6,w*.045);
    for (let k=-1;k<6;k++) {
      const y = (k*.19+.02*v)*H;
      g.strokeStyle = dk(col,.34); g.globalAlpha=.30; g.beginPath(); g.moveTo(-.02*w,y+.17*H); g.quadraticCurveTo(.24*w,y+.13*H,.56*w,y-.04*H); g.stroke();
      g.strokeStyle = lt(col,.7); g.globalAlpha=.34; g.beginPath(); g.moveTo(-.02*w,y+.22*H); g.quadraticCurveTo(.24*w,y+.18*H,.56*w,y+.01*H); g.stroke();
    }
    const sh = g.createLinearGradient(0,.62*H,0,H); sh.addColorStop(0,'rgba(40,16,4,0)'); sh.addColorStop(1,'rgba(70,20,10,.14)');
    g.globalAlpha=1; g.fillStyle=sh; g.fillRect(0,0,w,H); g.restore();
    g.restore();
  }
  SPR.set(key,s); return s;
}

/* ---------- planul tricotului: culoarea fiecărui ochi ---------- */
class Plan {
  constructor(cols, rows, fund) { this.cols=cols; this.rows=rows; this.pal=[fund]; this.ix=new Uint8Array(cols*rows); this.fl=new Uint8Array(cols*rows); this.tors=[]; this.skip=null; this.rib=null; this.fund=fund; }
  c(color) { let i=this.pal.indexOf(color); if(i<0){ this.pal.push(color); i=this.pal.length-1; } return i; }
  set(c,r,color,fluffy) { if(c<0||r<0||c>=this.cols||r>=this.rows) return; const k=r*this.cols+c; this.ix[k]=this.c(color); this.fl[k]=fluffy?1:0; }
  bmp(rows, map, cx, cy, sc=1, fluffy=false) {
    const w=rows[0].length*sc, h=rows.length*sc, x0=Math.round(cx-w/2), y0=Math.round(cy-h/2);
    for (let y=0;y<h;y++) for (let x=0;x<w;x++) { const ch=rows[Math.floor(y/sc)][Math.floor(x/sc)]; if(map[ch]) this.set(x0+x,y0+y,map[ch],fluffy); }
  }
  text(t, cx, cy, color) {
    const s=t.normalize('NFD').replace(/[^A-Za-z ]/g,'').toUpperCase(); const W=s.length*6-1; let x=Math.round(cx-W/2);
    for (const ch of s) { const b=LIT[ch]; if(b) for(let i=0;i<35;i++) if(b[i]==='1') this.set(x+i%5, Math.round(cy)-3+Math.floor(i/5), color); x+=6; }
  }
  masca(path, vb, cx, cy, w, hRows, color, fluffy, prag=.5) {
    const q=6, W=Math.ceil(w), H=Math.ceil(hRows), c=mk(W*q,H*q), g=c.getContext('2d',{willReadFrequently:true});
    g.scale(W*q/vb[2], H*q/vb[3]); g.translate(-vb[0],-vb[1]); g.fill(new Path2D(path),'evenodd');
    const d=g.getImageData(0,0,W*q,H*q).data, x0=Math.round(cx-W/2), y0=Math.round(cy-H/2);
    for(let y=0;y<H;y++) for(let x=0;x<W;x++){ let s=0; for(let j=0;j<q;j++) for(let i=0;i<q;i++) s+=d[((y*q+j)*W*q+x*q+i)*4+3]; if(s/(q*q*255)>prag) this.set(x0+x,y0+y,color,fluffy); }
  }
}
function dungi(p, lista, latime, amestec) {
  for (let r=0;r<p.rows;r++) for (let c=0;c<p.cols;c++) {
    const pos=(r*p.cols+c)/p.cols/latime; const j=Math.floor(pos), n=lista.length;
    const h=rnd(j*31+7), a=lista[Math.floor(rnd(j*17+3)*n)], b=lista[Math.floor(rnd((j+1)*17+3)*n)], fr=pos-j;
    let col = fr>.62+.2*h && rnd(r*911+c*13)<(fr-.55)*2 ? b : a;
    if (rnd(r*7+c*1013)<amestec) col=lista[Math.floor(rnd(r*c+9)*n)];
    p.set(c,r,col);
  }
}
function fel(p, m, mod) {               /* mod: 'mare' (hero/petic) sau 'spate' (pulover) */
  const M=MODELE[m], C=p.cols, R=p.rows, sp=mod==='spate';
  const presara=(fn,dx,dy)=>{ let k=0; for(let y=Math.round(p.liber||dy*(sp?.7:.45));y<R+dy;y+=dy,k++) for(let i=-Math.ceil(C/dx);i<=C/dx;i++){ const x=Math.round(C/2+(i+(k%2?.5:0))*dx); if(sp&&(x<5||x>C-5||y>R-(R>45?10:4)||(R>45&&Math.abs(y-R*.76)<11))) continue; fn(x,y,k); } };
  if (m<=1) { if (sp) p.inimaPuf=[C*.5,R*(C<44?.46:.38),Math.min(C*.19,11)]; else presara((x,y)=>p.bmp(INIMA,{'#':lt(M.fund,.26)},x,y),18,14); }
  else if (m<=4) {
    if (sp) { p.tors.push({c:Math.round(C/2)-7,w:14,per:22}); }
    else { const pas=26, n=Math.floor(C/pas), o=Math.round((C-(n-1)*pas)/2)-5; for(let i=0;i<n;i++) p.tors.push({c:o+i*pas,w:10,per:16}); }
  }
  else if (m===5) presara((x,y)=>p.bmp(INIMA,{'#':sp?M.cuv:mix(M.cuv,M.fund,.0)},x,y), sp?17:22, sp?15:16);
  else if (m===6) dungi(p,CURC,sp?1.7:2.2,.02);
  else if (m===7) dungi(p,MARO,1.35,.3);
  else if (m===8) { const u={B:'#6B3521',W:'#FBF4E6',K:'#23130C'}; if(sp) p.bmp(URS,u,C/2,R*.36,2); else presara((x,y)=>p.bmp(URS,{B:'#A8743F',W:'#EBD3A4',K:'#6B3521'},x,y),28,22); }
  else if (m===9) { const z={R:'#C93853',r:'#E77A8E',L:'#2F6A41'}; presara((x,y)=>p.bmp(ZMEURA,z,x,y), sp?18:26, sp?19:19); }
  return p;
}

/* ---------- desenarea țesăturii ---------- */
function tese(g, p, cw, ch, dpr, reg, depl) {
  const {cols,rows}=p, a=reg||[0,0,cols*cw,rows*ch];
  const c0=clamp(Math.floor(a[0]/cw)-1,0,cols), c1=clamp(Math.ceil(a[2]/cw)+1,0,cols), r0=clamp(Math.floor(a[1]/ch)-2,0,rows), r1=clamp(Math.ceil(a[3]/ch)+1,0,rows);
  const W=cw*dpr, H=ch*dpr, O=1/dpr, sw=cw+2*O, sh=ch*1.42+2*O;
  const inT=new Uint8Array(cols); for(const t of p.tors) for(let i=0;i<t.w;i++) if(t.c+i>=0&&t.c+i<cols) inT[t.c+i]=1;
  if (!p.skip) { g.fillStyle=dk(p.fund,.25); g.fillRect(a[0],a[1],a[2]-a[0],a[3]-a[1]); for(let r=r0;r<r1;r++) for(let c=c0;c<c1;c++){ const i=p.ix[r*cols+c]; if(i&&!inT[c]){ g.fillStyle=dk(p.pal[i],.25); g.fillRect(c*cw+cw*.1,r*ch-ch*.05,cw*.9,ch); } } }
  else { for(let r=r0;r<r1;r++) for(let c=c0;c<c1;c++){ const k=r*cols+c; if(!p.skip[k]){ g.fillStyle=dk(p.pal[p.ix[k]],.25); g.fillRect(c*cw+cw*.08,r*ch-ch*.1,cw*1.0,ch*1.15);} } }
  const pune=(c,r,x,y,col)=>{ let X=x,Y=y; if(depl){ const d=depl(x+cw/2,y+ch/2); X+=d[0]; Y+=d[1]; } g.drawImage(ochi(col,W,H,Math.floor(rnd(r*4099+c)*3)),X-O,Y-ch*.21-O,sw,sh); };
  for (let r=r0;r<r1;r++) for (let c=c0;c<c1;c++) {
    const k=r*cols+c; if(p.skip&&p.skip[k]) continue; if(inT[c]) continue;
    let col=p.pal[p.ix[k]];
    if (p.rib && p.rib(r)) { if(c%2) { g.fillStyle=dk(col,.3); g.fillRect(c*cw,r*ch,cw,ch*.9); continue; } g.drawImage(ochi(col,W,H,Math.floor(rnd(r*4099+c)*3)),(c-.18)*cw,r*ch-ch*.21,cw*1.42,sh); continue; }
    pune(c,r,c*cw,r*ch,col);
  }
  for (const t of p.tors) {
    if (t.c+t.w<c0||t.c>c1) continue;
    const n=(t.w-4)/2, mid=t.c+t.w/2;
    for (let r=r1-1;r>=r0;r--) for(const c of [t.c,t.c+1,t.c+t.w-2,t.c+t.w-1]) { const k=r*cols+c; if(c<0||c>=cols||(p.skip&&p.skip[k])) continue; const col=p.fund; g.fillStyle=dk(col,.36); g.fillRect(c*cw,r*ch,cw+.5,ch+.5); g.fillStyle=dk(col,.14); g.beginPath(); g.ellipse((c+.5)*cw,(r+.4)*ch,cw*.46,ch*.24,0,0,7); g.fill(); }
    for (const fata of [0,1]) for (let r=r0;r<r1;r++) for (const s of [-1,1]) {
      const f=r/t.per*Math.PI, z=Math.sin(f)*s>0?1:0; if(z!==fata) continue;
      const off=s*Math.cos(f)*(n/2+.1), sl=-s*Math.sin(f)*(n/2)*Math.PI/t.per;
      for (let i=0;i<n;i++) {
        const cx=mid+off+(i-(n-1)/2)*(.98-.12*Math.abs(Math.sin(f))), k=r*cols+clamp(Math.floor(cx),0,cols-1); if(p.skip&&p.skip[k]) continue;
        let col=p.fund; col=fata?lt(col,.10*Math.abs(Math.sin(f))):dk(col,.20*Math.abs(Math.sin(f)));
        let X=cx*cw, Y=r*ch+ch/2; if(depl){const d=depl(X,Y);X+=d[0];Y+=d[1];}
        g.save(); g.translate(X,Y); g.transform(1,0,-sl*cw/ch,1,0,0); g.drawImage(ochi(col,W,H,Math.floor(rnd(r*77+i)*3)),-cw/2-O,-ch*.71-O,sw,sh); g.restore();
      }
    }
  }
  for (const t of p.tors) for (let r=r0;r<r1;r++) for (let c=Math.max(c0,t.c);c<Math.min(c1,t.c+t.w);c++) { const k=r*cols+c; if((p.skip&&p.skip[k])||!p.ix[k]) continue; const col=p.pal[p.ix[k]]; g.fillStyle=dk(col,.36); g.fillRect(c*cw,r*ch-ch*.2,cw,ch*1.2); pune(c,r,c*cw,r*ch,col); }
  /* puful */
  g.lineCap='round';
  for (let r=r0;r<r1;r++) for (let c=c0;c<c1;c++) { const k=r*cols+c; if(!p.fl[k]) continue; const col=p.pal[p.ix[k]]; let d=depl?depl((c+.5)*cw,(r+.5)*ch):[0,0];
    for (let i=0;i<4;i++) { const s=k*4+i, an=rnd(s)*6.283, L=cw*(.9+rnd(s+5e6)*1.3), x=(c+rnd(s+1e6))*cw+d[0], y=(r+rnd(s+2e6))*ch+d[1], b=(rnd(s+3e6)-.5)*L;
      g.strokeStyle = i%3===0?dk(col,.17):i%3===1?col:lt(col,.6); g.lineWidth=cw*.085; g.globalAlpha=.8; g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo(x+Math.cos(an)*L*.5-Math.sin(an)*b*.6,y+Math.sin(an)*L*.5+Math.cos(an)*b*.6,x+Math.cos(an)*L,y+Math.sin(an)*L+L*.12); g.stroke(); } }
  g.globalAlpha=1;
}
/* fire pufoase de-a lungul unei linii */
function puf(g, pts, col, L, seed, des=1) {
  g.lineCap='round'; g.globalAlpha=.42; g.lineWidth=L*.20;
  for (let i=0;i<pts.length;i++) { const [x,y,n]=pts[i], a=n+(rnd(seed+i*13)-.5)*1.6, l=L*(.45+rnd(seed+i*19)*.35); g.strokeStyle=rnd(i+seed)>.4?col:dk(col,.10); g.beginPath(); g.moveTo(x,y); g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l); g.stroke(); }
  for (let strat=0;strat<3;strat++) for (let i=0;i<pts.length;i++) for (let k=0;k<3*des;k++) {
    const s=seed+i*61+k*7+strat*9973, [x,y,n]=pts[i], a=n+(rnd(s)-.5)*2.5, l=L*(.55+rnd(s+11)*.75), o=(rnd(s+23)-.5)*L*.55, b=(rnd(s+37)-.5)*l*.8;
    const X=x+Math.cos(n)*o, Y=y+Math.sin(n)*o;
    g.strokeStyle = strat===0?dk(col,.22):strat===1?(rnd(s+3)>.5?col:lt(col,.14)):(rnd(s+3)>.45?lt(col,.30):lt(col,.58));
    g.globalAlpha=.72; g.lineWidth=L*.04; g.beginPath(); g.moveTo(X,Y); g.quadraticCurveTo(X+Math.cos(a)*l*.5-Math.sin(a)*b,Y+Math.sin(a)*l*.5+Math.cos(a)*b,X+Math.cos(a)*l,Y+Math.sin(a)*l+l*.14); g.stroke();
  }
  g.globalAlpha=1;
}
function inimaPuf(g,cx,cy,s,col) {
  const pts=[]; for(let j=0;j<15;j++){ const q=(j+.6)/15; for(let i=0;i<14+q*34;i++){ const t=i/(14+q*34)*6.283, x=16*Math.pow(Math.sin(t),3)/16, y=-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/16; pts.push([cx+x*s*q,cy+y*s*q,Math.atan2(y,x)+.5]); } }
  puf(g,pts,col,s*.42,5,1);
}
/* andrele */
function andrea(g, x0, y0, x1, y1, gros) {
  const a=Math.atan2(y1-y0,x1-x0), L=Math.hypot(x1-x0,y1-y0); g.save(); g.translate(x0,y0); g.rotate(a);
  g.fillStyle='rgba(50,20,5,.28)'; g.beginPath(); g.roundRect(0,-gros*.1,L,gros,gros/2); g.fill();
  const gr=g.createLinearGradient(0,-gros/2,0,gros/2); gr.addColorStop(0,'#F3D9A4'); gr.addColorStop(.45,'#DDB070'); gr.addColorStop(1,'#9A6530'); g.fillStyle=gr;
  g.beginPath(); g.moveTo(0,-gros/2); g.lineTo(L-gros*3,-gros/2); g.quadraticCurveTo(L-gros*.6,-gros*.3,L,0); g.quadraticCurveTo(L-gros*.6,gros*.3,L-gros*3,gros/2); g.lineTo(0,gros/2); g.closePath(); g.fill();
  g.fillStyle='#6B3521'; g.beginPath(); g.arc(0,0,gros*1.15,0,7); g.fill(); g.fillStyle='rgba(255,255,255,.35)'; g.beginPath(); g.arc(-gros*.3,-gros*.4,gros*.35,0,7); g.fill();
  g.restore();
}
function randAndrele(g, xa, xb, y, cw, col, t, gros) {
  const w=xb-xa, m=xa+w*(.5+.38*Math.sin(t*26)), k=Math.sin(t*52)*gros*.5;
  andrea(g, xa-gros*4, y+gros*1.1+k, m+gros*5, y-gros*.5, gros); andrea(g, xb+gros*4, y+gros*.9-k, m-gros*5, y-gros*.3, gros);
  g.lineWidth=cw*.3; for(let x=xa+cw/2;x<xb;x+=cw){ g.strokeStyle=dk(col,.28); g.beginPath(); g.ellipse(x,y+gros*.1,cw*.32,gros*.95,0,2.6,6.8); g.stroke(); g.strokeStyle=lt(col,.12); g.beginPath(); g.ellipse(x-cw*.04,y+gros*.05,cw*.3,gros*.9,0,2.8,6.6); g.stroke(); }
}
/* firul răsucit */
const BOB=new Map();
function bob(col, gros, dpr) { const k=col+gros+dpr; let s=BOB.get(k); if(s) return s; const L=gros*1.55*dpr, G=gros*dpr; s=mk(L*1.5,G*1.5); const g=s.getContext('2d'); g.translate(L*.75,G*.75); g.rotate(.62); const q=g.createLinearGradient(0,-G*.42,0,G*.42); q.addColorStop(0,lt(col,.42)); q.addColorStop(.45,col); q.addColorStop(1,dk(col,.36)); g.fillStyle=q; g.beginPath(); g.ellipse(0,0,L*.56,G*.40,0,0,7); g.fill(); g.strokeStyle=dk(col,.45); g.globalAlpha=.55; g.lineWidth=dpr*.7; g.stroke(); g.globalAlpha=.5; g.strokeStyle=lt(col,.7); g.beginPath(); g.moveTo(-L*.36,-G*.12); g.quadraticCurveTo(0,-G*.26,L*.36,-G*.1); g.stroke(); BOB.set(k,s); return s; }
function fir(g, pts, i0, i1, col, gros, dpr, umbra=true) {
  const s=bob(col,gros,dpr), w=s.width/dpr, h=s.height/dpr, st=Math.max(1,Math.round(gros*.62/3)); i0-=i0%st;
  for (let i=i0;i<i1;i+=st) {
    if (umbra) { const j=Math.min(pts.length-1,i+10); if(j===i+10){ g.fillStyle='rgba(90,45,10,.05)'; g.beginPath(); g.arc(pts[j][0]+2,pts[j][1]+gros*.55,gros*.62,0,7); g.fill(); } }
    const p=pts[i], n=pts[Math.min(pts.length-1,i+2)], o=pts[Math.max(0,i-2)]; g.save(); g.translate(p[0],p[1]); g.rotate(Math.atan2(n[1]-o[1],n[0]-o[0])); g.drawImage(s,-w/2,-h/2,w,h); g.restore();
    if (i%(st*5)===0) { g.strokeStyle=lt(col,.35); g.globalAlpha=.5; g.lineWidth=.7; const a=rnd(i)*6.28; g.beginPath(); g.moveTo(p[0],p[1]); g.lineTo(p[0]+Math.cos(a)*gros*1.0,p[1]+Math.sin(a)*gros*1.0); g.stroke(); g.globalAlpha=1; }
  }
}
function curba(P, pas=3) {
  const out=[]; let rest=0;
  for (let i=0;i<P.length-1;i++) {
    const a=P[Math.max(0,i-1)], b=P[i], c=P[i+1], d=P[Math.min(P.length-1,i+2)], L=Math.hypot(c[0]-b[0],c[1]-b[1]), n=Math.max(2,Math.ceil(L*1.2/pas));
    for (let k=0;k<n;k++) { const t=k/n,t2=t*t,t3=t2*t; out.push([.5*(2*b[0]+(c[0]-a[0])*t+(2*a[0]-5*b[0]+4*c[0]-d[0])*t2+(3*b[0]-a[0]-3*c[0]+d[0])*t3), .5*(2*b[1]+(c[1]-a[1])*t+(2*a[1]-5*b[1]+4*c[1]-d[1])*t2+(3*b[1]-a[1]-3*c[1]+d[1])*t3)]); }
  }
  /* reeșantionare la pas egal */
  const r=[out[0]]; for(let i=1;i<out.length;i++){ let A=out[i-1],B=out[i]; let L=Math.hypot(B[0]-A[0],B[1]-A[1]); if(!L) continue; let d=pas-rest; while(d<=L){ r.push([A[0]+(B[0]-A[0])*d/L,A[1]+(B[1]-A[1])*d/L]); d+=pas; } rest=L-(d-pas); }
  return r;
}

/* ---------- puloverul întins, din măsurători ---------- */
function pulover(m, mas, nume, Wc, Hc, dpr, simplu) {
  const M=MODELE[m], N=2*Math.round(clamp(mas.piept*(simplu?.9:1.3),simplu?30:46,simplu?34:66)/2), rap=.86;
  const B=Math.round(clamp(N*(mas.spate/(mas.piept/2))/rap*.62, N*.7, N*2.2)), Gc=2*Math.round(clamp(N*mas.gat/mas.piept,N*.42,N*.84)/2), Gr=Math.max(simplu?4:7,Math.round(N*(mas.lung/(mas.piept/2))/rap*.55)), Sc=2*Math.round(N*.36/2), Sr=Math.round(N*.36);
  const cw=Math.min(Wc*(M.puf?.55:.60)/N, Hc*(M.puf?.86:.9)/((B+Gr)*rap)), ch=cw*rap, X=(Wc-N*cw)/2, Y0=(Hc-(B+Gr)*ch)/2, Y=Y0+Gr*ch;
  const cv=mk(Wc*dpr,Hc*dpr), g=cv.getContext('2d'); g.scale(dpr,dpr);
  const bz=M.baza, umar=Math.max(3,Math.round(B*.10)), hem=simplu?2:5;
  const p=new Plan(N,B,bz); fel(p,m,'spate'); p.skip=new Uint8Array(N*B); p.rib=r=>!M.puf&&r>=B-hem;
  for(let r=0;r<B;r++){ let w=N; if(r<umar){ const t=(r+1)/(umar+1); w=Gc+(N-Gc)*Math.pow(t,.72); } const q=r/B; if(q>.5) w=N*(1-.13*Math.pow((q-.5)/.5,1.6)); const e=Math.round((N-w)/2); for(let c=0;c<N;c++) if(c<e||c>=N-e) p.skip[r*N+c]=1; }
  if (!simplu && nume) p.text(nume,N/2,B*(m===8||m<=1?.74:.76), m<=1?M.puf:m===6?'#FFF6E8':M.cuv===M.fund?M.fir:(m<=4?M.puf:M.cuv));
  /* umbra */
  const strat=mk(Wc*dpr,Hc*dpr), s=strat.getContext('2d'); s.scale(dpr,dpr);
  const man=(sg)=>{ const q=new Plan(Sc,Sr,bz); if(m===6) dungi(q,CURC,1.7*N/Sc,.02); if(m===7) dungi(q,MARO,1.35,.3); q.rib=r=>!M.puf&&r>=Sr-(simplu?2:4); q.skip=new Uint8Array(Sc*Sr); for(let r=0;r<Sr;r++){ const e=Math.round(Sc*.10*r/Sr); for(let c=0;c<Sc;c++) if(c<e||c>=Sc-e) q.skip[r*Sc+c]=1; }
    s.save(); s.translate(sg<0?X+cw*3.2:X+N*cw-cw*3.2, Y+umar*ch+Sc*cw*.42); s.rotate(sg*-.98); s.translate(-Sc*cw/2,-ch*4); tese(s,q,cw,ch,dpr);
    if(M.puf){ const pt=[]; for(let i=0;i<=Sc*2;i++) pt.push([Sc*cw*(.08+.84*i/(Sc*2)),Sr*ch,Math.PI/2+(i/(Sc*2)-.5)*-.9]); puf(s,pt,M.puf,cw*4.2,400+sg,simplu?1:2); } s.restore(); };
  man(-1); man(1);
  s.save(); s.translate(X,Y); tese(s,p,cw,ch,dpr); 
  const um=s.createLinearGradient(0,0,N*cw,0); um.addColorStop(0,simplu?'rgba(50,20,5,.16)':'rgba(50,20,5,.26)'); um.addColorStop(.12,'rgba(50,20,5,0)'); um.addColorStop(.88,'rgba(50,20,5,0)'); um.addColorStop(1,simplu?'rgba(50,20,5,.2)':'rgba(50,20,5,.30)');
  s.restore();
  if (p.inimaPuf) inimaPuf(s,X+p.inimaPuf[0]*cw,Y+p.inimaPuf[1]*ch,p.inimaPuf[2]*cw,M.puf);
  /* gulerul */
  const gu=new Plan(Gc,Gr+2,bz); if(m===6) dungi(gu,CURC,1.7*N/Gc,.02); if(m===7) dungi(gu,MARO,1.35,.3); gu.rib=()=>true;
  const gx=X+(N-Gc)/2*cw; if(!M.puf){ s.fillStyle='rgba(50,20,5,.28)'; s.beginPath(); s.ellipse(X+N*cw/2,Y+ch*2.6,Gc*cw*.5,ch*2.4,0,0,7); s.fill(); }
  s.save(); s.translate(gx,Y0); tese(s,gu,cw,ch,dpr); s.restore();
  if (M.puf) { const pt=[],nr=simplu?6:12; for(let j=0;j<nr;j++) for(let i=0;i<=Gc;i++) { const t=i/Gc; pt.push([gx+Gc*cw*(t*1.06-.03), Y0+Gr*ch*(.12+.98*j/(nr-1))+Math.sin(t*3.14)*ch*2, Math.PI/2+(t-.5)*-1.7]); } puf(s,pt,M.puf,cw*4.6,77,1);
    const hm=[]; for(let j=0;j<(simplu?2:4);j++) for(let i=0;i<=N*1.4;i++){ const t=i/(N*1.4); hm.push([X+N*cw*(.075+.85*t),Y+B*ch-ch*(1+j*1.1)+Math.sin(t*3.14)*ch*1.2,Math.PI/2+(t-.5)*-1.3]); } puf(s,hm,M.puf,cw*4.6,990,1); }
  s.globalCompositeOperation='source-atop'; s.fillStyle=um; s.save(); s.translate(X,0); s.fillRect(0,Y,N*cw,B*ch); s.restore(); s.globalCompositeOperation='source-over';
  g.save(); g.shadowColor='rgba(78,37,4,.30)'; g.shadowBlur=(simplu?8:26)*dpr; g.shadowOffsetY=(simplu?3:12)*dpr; g.drawImage(strat,0,0,Wc,Hc); g.restore();
  return { cv, X, Y, Y0, cw, ch, N, B, Gc, gx, col:bz };
}

class Component extends DCLogic {
  constructor(p) {
    super(p);
    this.state = { m: Math.max(0, MODELE.findIndex(x=>x.id===(p&&p.start))), nume:'AYAH', gat:27, piept:36, spate:30, lung:8, loc:-1, per:0, tiles:[] };
    const r=()=>({current:null}); this.r={ root:r(), hero:r(), heroCv:r(), at:r(), sub:r(), ac:r() };
    this.sw=[]; this.mini=[]; this.cat=[];
    this.setSw=MODELE.map((_,i)=>el=>{this.sw[i]=el;}); this.setMini=Array.from({length:20},(_,i)=>el=>{this.mini[i]=el;}); this.setTile=Array.from({length:24},(_,i)=>el=>{this.cat[i]=el;});
  }
  componentDidMount() {
    this.prev=this.state; this.st0=this.props&&this.props.start;
    this.mq=matchMedia('(prefers-reduced-motion: reduce)'); this.red=this.mq.matches; this.onMq=()=>{this.red=this.mq.matches;this.cere();}; this.mq.addEventListener('change',this.onMq);
    this.kn=null; this.at=null; this.ptr={x:0,y:0,a:0,ta:0,tx:0,ty:0}; this.gol=0; this.idx=0; this.subP=-1;
    this.onScroll=()=>this.cere(); window.addEventListener('scroll',this.onScroll,{passive:true,capture:true});
    this.onSize=()=>{ clearTimeout(this.tm); this.tm=setTimeout(()=>this.masoara(),90); }; window.addEventListener('resize',this.onSize);
    this.ro=new ResizeObserver(this.onSize); if(this.r.root.current) this.ro.observe(this.r.root.current);
    this.masoara(true); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(()=>this.onSize());
  }
  componentWillUnmount() { window.removeEventListener('scroll',this.onScroll,{capture:true}); window.removeEventListener('resize',this.onSize); this.ro&&this.ro.disconnect(); this.mq&&this.mq.removeEventListener('change',this.onMq); cancelAnimationFrame(this.raf); clearTimeout(this.tq); clearTimeout(this.tm); }
  componentDidUpdate() {
    const n=this.state, s=this.prev||n; this.prev=n;
    const st=this.props&&this.props.start; if(st!==this.st0){ this.st0=st; const i=MODELE.findIndex(x=>x.id===st); if(i>=0&&i!==n.m){ this.setState({m:i}); return; } }
    if (s.m!==n.m) { this.heroNou(true); this.atelier(true); this.subsolBaza(); this.idx0=this.idx; this.firDeLaCapat(); }
    else if (['nume','gat','piept','spate','lung'].some(k=>s[k]!==n[k])) { this.atelier(false,true); clearTimeout(this.tq); this.tq=setTimeout(()=>this.atelier(false),200); }
    if (s.loc!==n.loc||s.nume!==n.nume||s.m!==n.m) this.miniIan();
    if (s.tiles!==n.tiles) this.pregTiles();
  }
  dims() { const w=this.r.root.current.clientWidth; return { w, dpr:Math.min(2,window.devicePixelRatio||1), tel:w<760 }; }
  masoara(prima) {
    const root=this.r.root.current; if(!root) return; const w=root.clientWidth, h=root.offsetHeight;
    if (w!==this.w0 || prima) { this.w0=w; this.petice(); this.atelier(false); this.miniuri(); this.subsolBaza(); this.heroNou(!!prima); }
    else { const c=this.r.heroCv.current; if(c&&this.hh!==this.r.hero.current.offsetHeight) this.heroNou(false); }
    this.drum(w,h);
    const n=Math.ceil(h/900), t=[]; for(let i=0;i<n&&i<24;i++) t.push({ i, ref:this.setTile[i], st:`position:absolute;left:0;top:${i*900}px;width:100%;height:${Math.min(900,h-i*900)}px;pointer-events:none` });
    this.H=h; if (JSON.stringify(t.map(x=>x.st))!==JSON.stringify((this.state.tiles||[]).map(x=>x.st))) this.setState({tiles:t}); else this.pregTiles();
    this.cere();
  }
  cere() { if(this.raf) return; this.raf=requestAnimationFrame(t=>{ this.raf=0; this.cadru(t); }); }
  statica() { return this.red || window.innerHeight > this.H*.8; }

  /* ----- hero ----- */
  heroPlan(m) {
    const {w,dpr,tel}=this.dims(), H=this.r.hero.current.offsetHeight, cw=tel?w/46:clamp(w/104,10,19), ch=cw*.86, C=Math.ceil(w/cw), R=Math.ceil(H/ch), M=MODELE[m];
    const p0=new Plan(C,R,M.fund); p0.liber=(tel?300:436)/ch; const p=fel(p0,m,'mare'), puf=m<=4;
    if (tel) { const k=42/751, y=Math.round(84/ch); p.masca(CUV1,[0,20,751,240],C/2,y+8,42,240*k*cw/ch*1,M.cuv,puf); p.masca(CUV2,[728,0,483,260],C/2,y+8+17,483*k*1.06,260*k*cw/ch*1.06,M.cuv,puf); }
    else { const ww=C*.86; p.masca(CUV1+CUV2,[0,0,1211,260],C/2,Math.round((102/ch)+ww*.2147*cw/ch/2),ww,ww*.2147*cw/ch,M.cuv,puf); }
    const cv=mk(w*dpr,H*dpr), g=cv.getContext('2d'); g.scale(dpr,dpr); tese(g,p,cw,ch,dpr);
    const l=g.createLinearGradient(0,0,0,H); l.addColorStop(0,'rgba(255,250,240,.10)'); l.addColorStop(1,'rgba(80,20,10,.10)'); g.fillStyle=l; g.fillRect(0,0,w,H);
    return { p,cv,cw,ch,w,H,R,C,col:M.fund };
  }
  heroNou(anim) {
    const c=this.r.heroCv.current; if(!c) return; const {dpr}=this.dims(), vechi=this.he; this.hh=this.r.hero.current.offsetHeight;
    this.he=this.heroPlan(this.state.m); c.width=this.he.cv.width; c.height=this.he.cv.height; this.hd=dpr;
    this.kn = anim && !this.statica0() ? { t0:performance.now(), d:vechi?1500:2300, v:vechi } : null; this.hDirty=true; this.cere();
  }
  statica0(){ return this.red || (this.H && this.statica()); }
  heroDes(t) {
    const h=this.he, c=this.r.heroCv.current; if(!h||!c) return false; const g=c.getContext('2d'), d=this.hd, W=h.w, H=h.H; let viu=false;
    g.setTransform(d,0,0,d,0,0); g.clearRect(0,0,W,H);
    if (this.kn) {
      const q=clamp((t-this.kn.t0)/this.kn.d,0,1), y=H-(H+30)*ease(q), v=this.kn.v;
      if (v&&y>0) g.drawImage(v.cv,0,0,v.cv.width,Math.max(1,y*d),0,0,W,y);
      if (y<H) { const a=Math.max(0,y); g.drawImage(h.cv,0,a*d,h.cv.width,h.cv.height-a*d,0,a,W,H-a); }
      if (y>-20) randAndrele(g,0,W,y,h.cw,h.col,q*(this.kn.d/1500),Math.max(7,h.cw*.75));
      if (q>=1) this.kn=null; viu=true;
    } else g.drawImage(h.cv,0,0,W,H);
    /* mâna trece peste tricot și ochiurile se întind */
    const P=this.ptr; P.x+=(P.tx-P.x)*.22; P.y+=(P.ty-P.y)*.22; P.a+=(P.ta-P.a)*.14;
    if (P.a>.02 && !this.kn) { const R=130, A=h.cw*1.5*P.a, x0=Math.max(0,P.x-R),x1=Math.min(W,P.x+R),y0=Math.max(0,P.y-R),y1=Math.min(H,P.y+R);
      if(x1>x0&&y1>y0){ g.save(); g.beginPath(); g.rect(x0,y0,x1-x0,y1-y0); g.clip();
      tese(g,h.p,h.cw,h.ch,d,[x0,y0,x1,y1],(x,y)=>{ const dx=x-P.x,dy=y-P.y,q=(dx*dx+dy*dy)/((R-22)*(R-22)); if(q>=1) return [0,0]; const f=.62*P.a*(1-q)*(1-q); return [dx*f,dy*f]; }); 
      const l=g.createLinearGradient(0,0,0,H); l.addColorStop(0,'rgba(255,250,240,.10)'); l.addColorStop(1,'rgba(80,20,10,.10)'); g.fillStyle=l; g.fillRect(x0,y0,x1-x0,y1-y0); g.restore(); }
      viu=true; } else if (P.ta>.02) viu=true;
    /* se deșiră la derulare */
    const u=this.gol; if (u>0) {
      const rr=Math.floor(u), f=u-rr, yE=H-rr*h.ch, inv=rr%2, xa=inv?W*(1-f):W*f;
      g.clearRect(0,yE,W,H-yE+1); g.clearRect(inv?xa:0,yE-h.ch,inv?W-xa:xa,h.ch+1);
      if (yE>0) { const ex=W/2, n=[], L=H-yE; n.push([xa,yE-h.ch*.5]); const N=Math.max(3,Math.ceil(L/34)); for(let i=1;i<=N;i++){ const k=i/N, e=k*k*(3-2*k); n.push([xa+(ex-xa)*e+Math.sin(i*2.1)*16*(1-k),yE+L*k]); } fir(g,curba(n),0,1e9>0?curba(n).length:0,MODELE[this.state.m].fir,8,d,false); }
    }
    return viu;
  }

  /* ----- petice, pulovere mici ----- */
  petice() { const {dpr}=this.dims(); MODELE.forEach((M,i)=>{ const c=this.sw[i]; if(!c) return; const w=c.clientWidth,h=c.clientHeight; if(!w) return; const cw=9.5,ch=cw*.86; c.width=w*dpr; c.height=h*dpr; const g=c.getContext('2d'); g.scale(dpr,dpr); const p=fel(new Plan(Math.ceil(w/cw),Math.ceil(h/ch),M.fund),i,'mare'); tese(g,p,cw,ch,dpr); }); }
  miniuri() { const {dpr}=this.dims(), ord=[0,6,3,8,1,7,2,9,4,5]; ord.forEach((m,i)=>this.unMini(this.mini[i],m,dpr)); this.miniIan(); }
  unMini(c,m,dpr) { if(!c||!c.clientWidth) return; const w=c.clientWidth,h=c.clientHeight; c.width=w*dpr; c.height=h*dpr; c.getContext('2d').drawImage(pulover(m,{gat:26,piept:36,spate:26,lung:7},'',w,h,dpr*1.5,true).cv,0,0,w*dpr,h*dpr); }
  miniIan() { const {dpr}=this.dims(); for(let i=0;i<10;i++){ const c=this.mini[10+i]; if(!c) continue; if(i===this.state.loc) this.unMini(c,this.state.m,dpr); else { c.width=c.width; } } }

  /* ----- atelierul ----- */
  atelier(anim,iute) { const c=this.r.at.current; if(!c||!c.clientWidth) return; const D=this.dims().dpr, dpr=iute?1:D, w=c.clientWidth,h=c.clientHeight, S=this.state, vechi=this.pu; this.pu=pulover(S.m,S,S.nume,w,h,dpr,false); this.pw=w; this.ph=h; if(c.width!==Math.floor(w*D)||c.height!==Math.floor(h*D)){ c.width=w*D; c.height=h*D; }
    this.ka = anim&&vechi&&!this.statica0() ? {t0:performance.now(),d:1500,v:vechi} : null; this.aDirty=true; this.cere(); }
  atDes(t) {
    const c=this.r.at.current, p=this.pu; if(!c||!p) return false; const {dpr}=this.dims(), g=c.getContext('2d'), W=this.pw,H=this.ph; g.setTransform(dpr,0,0,dpr,0,0); g.clearRect(0,0,W,H); let viu=false;
    if (this.ka) { const q=clamp((t-this.ka.t0)/this.ka.d,0,1), y=H-(H+20)*ease(q), v=this.ka.v.cv; if(y>0) g.drawImage(v,0,0,v.width,y*v.height/H,0,0,W,y); const a=Math.max(0,y); if(a<H) g.drawImage(p.cv,0,a*dpr,p.cv.width,p.cv.height-a*dpr,0,a,W,H-a); if(y>p.Y0-10&&y<p.Y+p.B*p.ch) randAndrele(g,p.X,p.X+p.N*p.cw,y,p.cw,p.col,q,8); if(q>=1) this.ka=null; viu=true; }
    else g.drawImage(p.cv,0,0,W,H);
    /* centimetrul */
    const S=this.state, mic=W<460; const banda=(x0,y0,x1,y1,txt)=>{ const L=Math.hypot(x1-x0,y1-y0); g.save(); g.translate(x0,y0); g.rotate(Math.atan2(y1-y0,x1-x0)); g.shadowColor='rgba(78,37,4,.25)'; g.shadowBlur=5; g.shadowOffsetY=2; g.fillStyle='#F4D25A'; g.fillRect(0,-8,L,16); g.shadowColor='transparent'; g.fillStyle='#4E2504'; for(let i=0;i*6<L;i++) g.fillRect(i*6+2,-8,1,i%5?4:8); g.fillStyle='#8C8C8C'; g.fillRect(-3,-9,6,18); g.fillRect(L-3,-9,6,18);
      g.font='700 '+(mic?13:15)+'px "Plus Jakarta Sans",sans-serif'; const tw=g.measureText(txt).width+16; g.fillStyle='#FFFAF3'; g.beginPath(); g.roundRect(L/2-tw/2,-13,tw,26,13); g.fill(); g.strokeStyle='#4E2504'; g.lineWidth=1.4; g.stroke(); g.fillStyle='#4E2504'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(txt,L/2,1); g.restore(); };
    const xr=Math.min(W-16,p.X+p.N*p.cw+(mic?34:Math.max(40,p.N*p.cw*.20))); banda(xr,p.Y+p.ch*2,xr,p.Y+p.B*p.ch,S.spate+' cm');
    const yb=p.Y+p.B*p.ch*.60; banda(p.X-6,yb,p.X+p.N*p.cw+6,yb,S.piept+' cm în jurul pieptului'.replace(' în jurul pieptului',mic?'':' în jurul pieptului'));
    banda(p.gx-14,p.Y-p.ch*1.2,p.gx+p.Gc*p.cw+14,p.Y-p.ch*1.2,S.gat+' cm');
    return viu;
  }

  /* ----- drumul firului prin pagină ----- */
  drum(w,h) {
    const root=this.r.root.current, R=root.getBoundingClientRect(), P=[]; const tel=w<760;
    root.querySelectorAll('[data-fir]').forEach(e=>{ const tx=e.getAttribute('data-tx'); if(tel&&tx==='-'||!tel&&e.getAttribute('data-fir')==='tel') return; const b=e.getBoundingClientRect(), x=tel&&tx?w*tx/100:b.left-R.left, y=b.top-R.top, k=e.getAttribute('data-fir'), s=tel?.5:1;
      if (k==='bucla'||k==='bucla-') { const r=44*s; P.push([x-r*1.9,y+r*.75]); for(let i=0;i<=10;i++){ const a=Math.PI/2-i/10*6.283; P.push([x+Math.cos(a)*r+(i-5)*4.5*s,y+Math.sin(a)*r]); } P.push([x+r*1.9,y+r*1.25]); }
      else if (k==='inima') { const q=tel?6.2:10; for(let i=0;i<=26;i++){ const t=Math.PI+.12+i/26*(6.283-.24); P.push([x+16*Math.pow(Math.sin(t),3)*q, y-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*q]); } }
      else P.push([x,y]); });
    if (P.length<2) { this.pts=null; return; }
    this.pts=curba(P); let m=0; this.rm=new Float32Array(this.pts.length); this.pts.forEach((p,i)=>{ m=Math.max(m,p[1]); this.rm[i]=m; });
  }
  pregTiles() { const {dpr,w,tel}=this.dims(), d=Math.min(dpr,tel?2:1.5); this.td=d; this.cat.forEach((c,i)=>{ if(!c||i>=this.state.tiles.length) return; const W=Math.round(w*d),H=Math.round(c.clientHeight*d); c.width=W; c.height=H; }); this.idx=Math.min(this.idx,this.pts?this.pts.length:0); const pana=this.idx; this.idx=0; this.firPana(pana); this.cere(); }
  firDeLaCapat() { this.pregTiles(); }
  firPana(n) {
    if(!this.pts||n<=this.idx) return; const {tel}=this.dims(), G=tel?6:8.5, col=MODELE[this.state.m].fir;
    let a=this.idx; while(a<n){ const b=Math.min(n,a+60); let y0=1e9,y1=-1e9; for(let i=a;i<b;i++){ y0=Math.min(y0,this.pts[i][1]); y1=Math.max(y1,this.pts[i][1]); }
      for(let k=Math.floor((y0-40)/900);k<=Math.floor((y1+40)/900);k++){ const c=this.cat[k]; if(!c||!c.width) continue; const g=c.getContext('2d'); g.setTransform(this.td,0,0,this.td,0,-k*900*this.td); fir(g,this.pts,a,b,col,G,this.td); }
      a=b; } this.idx=n;
  }
  firCadru() {
    if(!this.pts||!this.state.tiles.length) return false; const root=this.r.root.current, top=-root.getBoundingClientRect().top, vh=window.innerHeight; let tinta;
    if (this.statica()) tinta=this.pts.length; else { const L=top+vh*(top+vh>=this.H-60?1:.70); let a=0,b=this.rm.length; while(a<b){ const m=(a+b)>>1; this.rm[m]<=L?a=m+1:b=m; } tinta=a; }
    if (tinta>this.idx) { const pas=this.statica()?1e9:Math.max(6,(tinta-this.idx)*.13); this.firPana(Math.min(tinta,Math.ceil(this.idx+pas))); }
    const ac=this.r.ac.current; if(ac){ const i=Math.max(2,this.idx-1), p=this.pts[Math.min(i,this.pts.length-1)], o=this.pts[Math.max(0,i-7)]; const gata=this.idx>=this.pts.length-2||this.idx<4; ac.style.opacity=gata?0:1; ac.style.transform=`translate(${p[0]}px,${p[1]}px) rotate(${Math.atan2(p[1]-o[1],p[0]-o[0])}rad)`; }
    return tinta>this.idx;
  }

  /* ----- subsolul: firul devine tricot ----- */
  subsolBaza() { const c=this.r.sub.current; if(!c||!c.clientWidth) return; const {dpr,tel}=this.dims(), M=MODELE[this.state.m], w=c.clientWidth,h=c.clientHeight,cw=tel?w/94:clamp(w/190,6.4,9),ch=cw*.86,C=Math.ceil(w/cw),R=Math.ceil(h/ch); const p=new Plan(C,R,M.fund); if(this.state.m===6) dungi(p,CURC.map(x=>dk(x,.12)),5,.04); if(this.state.m===7) dungi(p,MARO,1.35,.3);
    const mw=tel?84:98, mh=mw*.75*cw/ch; p.masca(MASCOTA,[0,0,1211,908],C/2,tel?172/ch:R*.375,mw,mh,M.cuv,false,.36);
    const cv=mk(w*dpr,h*dpr),g=cv.getContext('2d'); g.scale(dpr,dpr); tese(g,p,cw,ch,dpr); this.sb={cv,w,h,cw,col:M.fund}; c.width=w*dpr; c.height=h*dpr; this.subP=-1; this.cere(); }
  subDes(t) { const c=this.r.sub.current, s=this.sb; if(!c||!s) return false; const b=c.getBoundingClientRect(), vh=window.innerHeight; const q=this.statica()?1:clamp((vh-b.top-40)/(Math.min(s.h,vh)*.86),0,1); if(this.subV===undefined) this.subV=0; this.subV=this.statica()?1:Math.max(this.subV,this.subV+(q-this.subV)*.12); if(q>.985&&this.subV>.97) this.subV=1; if(Math.abs(this.subV-this.subP)<.0004) return false; this.subP=this.subV;
    const {dpr}=this.dims(), g=c.getContext('2d'); g.setTransform(dpr,0,0,dpr,0,0); g.clearRect(0,0,s.w,s.h); const y=s.h*(1-this.subV); if(this.subV>0.002){ g.drawImage(s.cv,0,y*dpr,s.cv.width,s.cv.height-y*dpr,0,y,s.w,s.h-y); if(y>1) randAndrele(g,0,s.w,y,Math.max(8,s.cw),s.col,this.subV*5,8); } return this.subV<1&&q>this.subV+.001; }

  cadru(t) {
    const H=this.r.hero.current; if(!H) return; let viu=false; const vh=window.innerHeight, hb=H.getBoundingClientRect();
    let gol=0; if(!this.statica()&&this.he) { const s=-hb.top, s0=Math.max(0,this.he.H-vh); gol=clamp((s-s0-24)/(vh*.72),0,1)*this.he.R; }
    if (hb.bottom>-50 && (this.kn||this.hDirty||gol!==this.gol||this.ptr.ta>0||this.ptr.a>.02)) { this.gol=gol; this.hDirty=false; viu=this.heroDes(t)||viu; if(!viu&&this.ptr.a<=.02) this.ptr.a=0; }
    const a=this.r.at.current; if(a&&(this.ka||this.aDirty)) { this.aDirty=false; viu=this.atDes(t)||viu; }
    viu=this.firCadru()||viu; viu=this.subDes(t)||viu;
    if (viu) this.cere();
  }
  atinge(e) { const b=this.r.heroCv.current.getBoundingClientRect(); this.ptr.tx=e.clientX-b.left; this.ptr.ty=e.clientY-b.top; if(this.ptr.a<.03){ this.ptr.x=this.ptr.tx; this.ptr.y=this.ptr.ty; } this.ptr.ta=this.red?0:1; this.cere(); }

  renderVals() {
    const S=this.state, M=MODELE[S.m], P=PERECHI[S.per], D=this.D||(this.D={});
    const alege=i=>()=>this.setState({m:i});
    const inel=(on)=>on?'inset 0 0 0 3px #4E2504':'inset 0 0 0 0 transparent';
    return {
      ...this.r, tiles:S.tiles, M, dog:POZE[M.id], numeDeAles:M.nume, pret:M.pret+' lei', fir:M.fir,
      atinge:D.a||(D.a=e=>this.atinge(e)), pleaca:D.p||(D.p=()=>{this.ptr.ta=0;this.cere();}),
      gheme: MODELE.map((x,i)=>({ i, nume:x.nume, col:x.ghem, inch:dk(x.ghem,.28), desch:lt(x.ghem,.45), pick:alege(i), pressed:i===S.m, st:`width:48px;height:48px;padding:3px;border:0;border-radius:50%;cursor:pointer;background:${i===S.m?'#FFFFFF':'transparent'};box-shadow:${inel(i===S.m)};display:block` })),
      parada: MODELE.map((x,i)=>({ i, nume:x.nume, pret:x.pret+' lei', poza:POZE[x.id], sw:this.setSw[i], pick:alege(i), txt:i===S.m?'E pe andrele acum':'Tricotează-l pe acesta', pressed:i===S.m, rot:`rotate(${[-1.6,1.2,-.6,1.8,-1.2,.8,-1.8,1.4,-.8,1.6][i]}deg)` })),
      masuri: MASURI.map(q=>({ ...q, id:'m-'+q.k, val:S[q.k], txt:S[q.k]+' cm', ch:e=>this.setState({[q.k]:+e.target.value}) })),
      nume:S.nume, scrie:D.s||(D.s=e=>this.setState({nume:e.target.value.replace(/[^A-Za-zĂÂÎȘȚăâîșțŞŢşţ]/g,'').slice(0,7).toUpperCase()})),
      dec: Array.from({length:10},(_,i)=>({ i, ref:this.setMini[i], rot:`rotate(${[-3,2,-1,3,-2,1,-3,2,-1,3][i]}deg)` })),
      ian: Array.from({length:10},(_,i)=>({ i, ref:this.setMini[10+i], gol:i!==S.loc, nr:i+1, et:i===S.loc?`Locul ${i+1}, ales de tine`:`Alege locul ${i+1} din ianuarie`, pressed:i===S.loc, pick:()=>this.setState({loc:S.loc===i?-1:i}) })),
      ales:S.loc>=0, nealees:S.loc<0, textLoc:`Locul ${S.loc+1} e al lui ${S.nume?S.nume[0]+S.nume.slice(1).toLowerCase():'câinelui tău'}`,
      perechi: PERECHI.map((x,i)=>({ nume:x.nume, pick:()=>this.setState({per:i}), pressed:i===S.per, st:`min-height:48px;padding:0 20px;border-radius:24px;border:2px solid #4E2504;cursor:pointer;font:600 16px 'Plus Jakarta Sans',sans-serif;color:${i===S.per?'#FFF6EC':'#4E2504'};background:${i===S.per?'#4E2504':'transparent'}` })),
      P, pFoto:POZE[P.foto], pCaine:POZE[MODELE[P.caine].id], pCaineNume:MODELE[P.caine].nume, pCainePret:MODELE[P.caine].pret+' lei',
      foto:POZE
    };
  }
}
(()=>{
 const tpl=document.getElementById('sablon').content, root=document.getElementById('pagina');
 const get=(p,s)=>{p=p.trim(); if(p==='true')return true;if(p==='false')return false; return p.split('.').reduce((o,k)=>o==null?o:o[k],s)};
 const H=/\{\{([^}]+)\}\}/g; const val=(v,s)=>{const m=v.match(/^\{\{([^}]+)\}\}$/);return m?get(m[1],s):v.replace(H,(_,p)=>get(p,s))};
 const cc=new Map(), css=t=>{let o=cc.get(t);if(o)return o;o={};String(t).split(/;(?![^(]*\))/).forEach(d=>{const i=d.indexOf(':');if(i<0)return;o[d.slice(0,i).trim().replace(/-([a-z])/g,(_,c)=>c.toUpperCase())]=d.slice(i+1).trim()});cc.set(t,o);return o};
 const N={class:'className',for:'htmlFor',onclick:'onClick',onchange:'onChange',onpointermove:'onPointerMove',onpointerdown:'onPointerDown',onpointerleave:'onPointerLeave',maxlength:'maxLength',autocomplete:'autoComplete',tabindex:'tabIndex'};
 const E=React.createElement, kids=(n,s)=>[...n.childNodes].map((c,i)=>node(c,s,i));
 const node=(n,s,key)=>{ if(n.nodeType===3){const t=n.textContent;return t.trim()||/^ +$/.test(t)?t.replace(H,(_,p)=>get(p,s)):null} if(n.nodeType!==1)return null; const t=n.localName;
  if(t==='sc-for')return E(React.Fragment,{key},...(val(n.getAttribute('list'),s)||[]).map((it,i)=>E(React.Fragment,{key:i},...kids(n,{...s,[n.getAttribute('as')]:it,$index:i}))));
  if(t==='sc-if')return val(n.getAttribute('value'),s)?E(React.Fragment,{key},...kids(n,s)):null;
  const p={key}; for(const a of n.attributes){let k=N[a.name]||a.name,v=val(a.value,s); if(k==='style')v=css(v); if(k.includes('-')&&!/^(aria|data)-/.test(k))k=k.replace(/-([a-z])/g,(_,c)=>c.toUpperCase()); p[k]=v}
  const c=kids(n,s); return E(t,p,...(c.length?c:[]))};
 class Pagina extends Component{render(){return E(React.Fragment,null,...kids(tpl,this.renderVals()))}}
 ReactDOM.createRoot(root).render(E(Pagina,{start:'inima-roz'}));
})();
