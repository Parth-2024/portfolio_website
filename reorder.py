import os

filepath = r'c:\Users\parth\Work\Porfolio\index.html'
with open(filepath, 'r', encoding='utf-8') as f:
    text = f.read()

# Fix the merged footer and about section comments
text = text.replace('    </footer>        <!-- 4. ABOUT SECTION -->', '    </footer>\n\n        <!-- 4. ABOUT SECTION -->')

hero_end = text.find('        <!-- 6. PROJECTS SECTION -->')
projects_start = text.find('        <!-- 6. PROJECTS SECTION -->')
experience_start = text.find('        <!-- 7. EXPERIENCE & EDUCATION TIMELINE -->')
achievements_start = text.find('        <!-- 8. ACHIEVEMENTS SECTION -->')
widgets_start = text.find('        <!-- LIVE STATUS WIDGET -->')
contact_start = text.find('        <!-- 10. CONTACT SECTION -->')
main_end_1 = text.find('    </main>\n', contact_start)
footer_start = text.find('    <!-- 11. FOOTER -->')
about_start = text.find('        <!-- 4. ABOUT SECTION -->')
skills_start = text.find('        <!-- 5. SKILLS MATRIX -->')
main_end_2 = text.find('    </main>\n', skills_start)
script_start = text.find('    <!-- Scripts -->')

projects_block = text[projects_start:experience_start]
experience_block = text[experience_start:achievements_start]
achievements_block = text[achievements_start:widgets_start]
widgets_block = text[widgets_start:contact_start]
contact_block = text[contact_start:main_end_1]
footer_block = text[footer_start:about_start]
about_block = text[about_start:skills_start]
skills_block = text[skills_start:main_end_2]

# Construct the new HTML order
new_text = (
    text[:hero_end] + 
    projects_block + 
    about_block + 
    skills_block + 
    experience_block + 
    achievements_block + 
    contact_block + 
    "    </main>\n\n" + 
    widgets_block + 
    footer_block + 
    text[script_start:]
)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(new_text)

print("Reordering complete")
