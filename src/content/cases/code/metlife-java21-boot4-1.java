// jjwt 0.9.1 → 0.12
Jwts.parser().setSigningKey(key).parseClaimsJws(token).getBody();
Jwts.parser().verifyWith(key).build().parseSignedClaims(token).getPayload();

// Boot 4: 패키지가 바뀐 Tomcat 커스터마이저
import org.springframework.boot.web.embedded.tomcat.TomcatConnectorCustomizer; // 2.x~3.x
import org.springframework.boot.tomcat.TomcatConnectorCustomizer;              // 4.x

// Hibernate 7
@Where(clause = "del_yn = 'N'")        // 제거됨
@SQLRestriction("del_yn = 'N'")

// Spring Framework 7: HttpHeaders는 더 이상 MultiValueMap이 아님
.headers(h -> h.addAll(headersMap))
.headers(h -> headersMap.forEach(h::addAll))