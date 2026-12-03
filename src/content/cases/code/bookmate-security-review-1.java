// ── 고친 코드: BookServiceImpl ──
public void saveBook(List<BookDto> bookList, String userId) {
    // 한 요청에 섞여 올 수 있는 모든 모임 번호를 저장 전에 검사한다
    bookList.stream().map(BookDto::getGroup_num).distinct()
            .forEach(num -> checkManager(num, userId));
    ...
}

public void checkManager(int group_num, String userId) {
    GroupDto group = groupDao.getData(group_num);
    if (userId == null || group == null || !userId.equals(group.getManager_id())) {
        throw new ResponseStatusException(HttpStatus.FORBIDDEN, "모임장만 책 목록을 바꿀 수 있습니다.");
    }
}
// 컨트롤러의 try/catch는 이 403까지 500 "저장 실패"로 바꿔 버려서 걷어 냈다


// ── 테스트: BookOwnerSecurityTest (실제 Oracle 컨테이너에서 실행) ──
@Test
void nonManagerCannotDeleteBooks() throws Exception {
    mvc.perform(deleteBook(INTRUDER, "111"))
       .andExpect(status().isForbidden());        // 모임장이 아니면 403
    assertThat(bookCount("111")).isOne();         // 책은 그대로 남아 있어야 한다
}

@Test
void managerCanAddAndDeleteBooks() throws Exception {
    mvc.perform(addBook(OWNER, "222")).andExpect(status().isOk());
    assertThat(bookCount("222")).isOne();
    mvc.perform(deleteBook(OWNER, "111")).andExpect(status().isOk());
    assertThat(bookCount("111")).isZero();
}

@Test
void unknownGroupIsForbidden() throws Exception {  // 없는 모임 번호도 403
    mvc.perform(post("/test/bookDelete").param("group_num", "-12345").param("isbn", "111")
            .with(user(OWNER)).sessionAttr("id", OWNER).with(csrf()))
       .andExpect(status().isForbidden());
}
