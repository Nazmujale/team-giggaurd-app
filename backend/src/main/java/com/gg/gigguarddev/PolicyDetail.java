package com.gg.gigguarddev;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Data
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class PolicyDetail {
    @Id
    private String policyNumber; // Usually a String like "POL-12345"

    private String occupation;
    private LocalDateTime startDate;
    private LocalDateTime endDate;
    private Long hourlyRate;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    @JsonBackReference
    private User user; // This creates the Foreign Key in SQLite

    public String getUserName(){
        return (user!=null)?user.getFirstName()+" "+user.getLastName():"N/A";
    }


}
