
package com.deepotsav.deepotsav.controller;

import  org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;


@Controller
public class HomeController {
@GetMapping("/")
public String home(Model model) {
    model.addAttribute(
        "englishmessage",
        "Whishing Everyone a Very Happy and Prosperous Diwali!"
    );
    model.addAttribute(
        "sanskritmessage",
          "सर्वेभ्यः दीपावलीपर्वणः हार्दिकाः शुभाशयाः ।"

    );


    model.addAttribute(
        "sholka",
        "तमसो मा ज्योतिर्गमय।"
    );
    model.addAttribute(
        "translation",
        "Lead me from darkness to light."
    );

    return "index";
}


    
}
