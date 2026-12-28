const assert = require('node:assert/strict');
const {test} = require('node:test');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const read = file => readFileSync(join(__dirname, '..', file), 'utf8');
const languages = ['', 'pt/', 'fr/', 'de/', 'es/'];
const suite = ["ai-compliance-auditor", "security-awareness-coach", "zion-ai-vendor-risk", "zion-ai-threat-modeler"];
for (const path of languages) {
  const page = read(path + 'index.html');
  test((path || 'en') + ' review form, translations and related apps', () => {
    assert.equal(page.match(/type="checkbox"/g).length, 4);
    assert.equal(page.match(/aria-current="page"/g).length, 1);
    const header = page.match(/<header>[\s\S]*?<\/header>/)[0];
    assert.equal(header.match(/<a [^>]*hreflang=/g).length, 5);
    assert.equal(page.match(/<a [^>]*hreflang=/g).length, path ? 7 : 6); // Precisely one added native scope link; all five header links remain.
    assert.match(page, /method="dialog"/);
    for (const app of suite) {
      assert.ok(page.includes('https://ziontechgroup.com/' + app + '/' + path + '"'));
    }
    assert.ok(page.includes('/discovery/#dq'));
    assert.doesNotMatch(page, /discovery-written-pilot-brief|\$99/);
    assert.doesNotMatch(read('review.js'), /fetch\(|localStorage|innerHTML|XMLHttpRequest/);
  });
}

const vm=require('node:vm');
const contracts={
  "en": {
    "note": "Fictional case: the supplier’s quote matches the approved scope, but a message asks to change payment details and provides a new telephone number. A reply to that message or a call to that new number is not independent confirmation. If the contact recorded earlier by the team is unavailable, keep the change paused and the second box unmarked, even if pausing, reporting and follow-up are documented. Report through the approved internal channel, omit confidential details, and record a reviewer and next check. All four marks still require a human decision; this exercise does not authorize payment or modify supplier records.",
    "label": "Compare the separate fictional procurement scope example",
    "limit": "The guide illustrates documented quote scope. A matched scope is not verification of changed payment details. No checklist values are transferred, no purchase or payment is approved.",
    "href": "https://ziontechgroup.com/ai-procurement-copilot/#scope-example",
    "lang": "en"
  },
  "pt": {
    "note": "Caso fictício: a proposta do fornecedor corresponde ao escopo aprovado, mas uma mensagem pede alteração dos dados de pagamento e informa um novo telefone. Responder à mensagem ou ligar para esse novo número não é confirmação independente. Se o contato cadastrado anteriormente pela equipe estiver indisponível, mantenha a alteração suspensa e a segunda caixa desmarcada, mesmo com suspensão, relato e acompanhamento documentados. Relate pelo canal interno aprovado, omita dados confidenciais e registre responsável e próxima verificação. As quatro marcações ainda exigem decisão humana; o exercício não autoriza pagamento nem altera cadastro de fornecedor.",
    "label": "Veja o exemplo fictício separado de comparação de escopo de compra",
    "limit": "O guia ilustra escopo documentado de propostas. Escopo equivalente não verifica alteração dos dados de pagamento. Nenhum valor do checklist é transferido, nenhuma compra ou pagamento é aprovado.",
    "href": "https://ziontechgroup.com/ai-procurement-copilot/index-pt-br.html#scope-example",
    "lang": "pt-BR"
  },
  "es": {
    "note": "Caso ficticio: la oferta del proveedor coincide con el alcance aprobado, pero un mensaje pide cambiar los datos de pago y aporta un nuevo teléfono. Responder al mensaje o llamar a ese número nuevo no es confirmación independiente. Si el contacto registrado anteriormente por el equipo no está disponible, mantén el cambio en pausa y la segunda casilla sin marcar, aunque estén documentadas la pausa, la notificación y el seguimiento. Informa por el canal interno aprobado, omite datos confidenciales y registra la persona responsable y la próxima comprobación. Las cuatro marcas siguen requiriendo una decisión humana; este ejercicio no autoriza pagos ni modifica registros del proveedor.",
    "label": "Consulta el ejemplo ficticio independiente de comparación de alcance de compra",
    "limit": "La guía ilustra el alcance documentado de las ofertas. Un alcance equivalente no verifica cambios en los datos de pago. No se transfieren datos de la lista ni se aprueba ninguna compra o pago.",
    "href": "https://ziontechgroup.com/ai-procurement-copilot/index-es.html#scope-example",
    "lang": "es"
  },
  "fr": {
    "note": "Cas fictif : l’offre du fournisseur correspond au périmètre approuvé, mais un message demande une modification des coordonnées de paiement et fournit un nouveau numéro de téléphone. Répondre à ce message ou appeler ce nouveau numéro n’est pas une confirmation indépendante. Si le contact préalablement enregistré par l’équipe est indisponible, maintenez la modification en suspens et la deuxième case décochée, même si la suspension, le signalement et le suivi sont documentés. Signalez via le canal interne approuvé, omettez les données confidentielles et consignez le responsable et la prochaine vérification. Quatre cases cochées nécessitent toujours une décision humaine ; cet exercice n’autorise aucun paiement et ne modifie pas les dossiers fournisseurs.",
    "label": "Consulter l’exemple fictif distinct de comparaison du périmètre d’achat",
    "limit": "Le guide illustre le périmètre documenté des offres. Un périmètre identique ne vérifie pas une modification des coordonnées de paiement. Aucune valeur de la liste n’est transférée, aucun achat ni paiement n’est approuvé.",
    "href": "https://ziontechgroup.com/ai-procurement-copilot/index-fr.html#scope-example",
    "lang": "fr"
  },
  "de": {
    "note": "Fiktiver Fall: Das Lieferantenangebot entspricht dem genehmigten Leistungsumfang, aber eine Nachricht verlangt geänderte Zahlungsdaten und nennt eine neue Telefonnummer. Eine Antwort auf diese Nachricht oder ein Anruf bei der neuen Nummer ist keine unabhängige Bestätigung. Ist der zuvor vom Team hinterlegte Kontakt nicht erreichbar, lassen Sie die Änderung ausgesetzt und das zweite Kästchen frei, auch wenn Aussetzung, Meldung und Nachverfolgung dokumentiert sind. Melden Sie über den genehmigten internen Kanal, lassen Sie vertrauliche Angaben weg und erfassen Sie Prüfverantwortlichen und nächsten Prüftermin. Auch vier Markierungen erfordern eine menschliche Entscheidung; diese Übung genehmigt keine Zahlung und ändert keine Lieferantendaten.",
    "label": "Das separate fiktive Beispiel zum Vergleich des Beschaffungsumfangs ansehen",
    "limit": "Der Leitfaden veranschaulicht den dokumentierten Angebotsumfang. Übereinstimmender Umfang bestätigt keine geänderten Zahlungsdaten. Es werden keine Prüflistenwerte übertragen und keine Einkäufe oder Zahlungen genehmigt.",
    "href": "https://ziontechgroup.com/ai-procurement-copilot/index-de.html#scope-example",
    "lang": "de"
  }
};
function staticCheck(html,v){
 const note='<p id="payment-verification-example">'+v.note+'</p>';
 const link='<a id="procurement-scope-link" href="'+v.href+'" lang="'+v.lang+'" hreflang="'+v.lang+'" aria-describedby="procurement-scope-note">'+v.label+'</a>';
 assert.ok(html.includes(note));assert.ok(html.includes(link));assert.ok(html.includes('<p id="procurement-scope-note">'+v.limit+'</p>'));
 assert.equal((html.match(/(?:^|\s)id="procurement-scope-link"/g)||[]).length,1);
 assert.ok(html.includes('<html lang="'+v.lang+'">'));assert.ok(read('README.md').includes(v.href));assert.equal(new URL(v.href).search,'');
}
function exercise(html,lang){
 const element=()=>({textContent:'',children:[],fn:{},
  replaceChildren(...children){this.children=children;},append(...children){this.children.push(...children);},
  addEventListener(e,f){this.fn[e]=f;},focus(){this.focused=true;}
 });
 const labels=JSON.parse(html.match(/<script id="labels" type="application\/json">([\s\S]*?)<\/script>/)[1]);
 const items=Array.from(html.matchAll(/<label><input type="checkbox"><span>([^<]+)<\/span><\/label>/g),m=>m[1]);
 const fields=items.map(x=>({checked:false,closest:()=>({textContent:x})}));
 const progress=element(),open=element(),form=element(),label={textContent:JSON.stringify(labels)};
 vm.runInNewContext(read('review.js'),{document:{getElementById:id=>({open,review:form,progress,labels:label}[id]),querySelectorAll:()=>fields,createElement:element}});
 const result=()=>[open.children[0]?.textContent,open.children[1]?.children.map(c=>c.textContent)];
 assert.equal(progress.textContent,labels[2]+' · 0 / 4');
 for(const i of [0,2,3])fields[i].checked=true;
 form.fn.input();assert.equal(progress.textContent,labels[2]+' · 3 / 4');
 let prevented=false;form.fn.submit({preventDefault(){prevented=true;}});assert.ok(prevented);
 assert.deepEqual(result(),[labels[3],[items[1]]]);assert.equal(open.focused,true);
 fields[1].checked=true;form.fn.input();form.fn.submit({preventDefault(){}});
 assert.deepEqual(result(),[labels[2]+' · 4 / 4',[labels[4]]]);
 form.fn.reset({preventDefault(){}});assert.ok(fields.every(x=>!x.checked));assert.equal(progress.textContent,labels[2]+' · 0 / 4');assert.equal(open.children.length,0);
}
for(const [code,v] of Object.entries(contracts)){
 test(code+' native procurement scope and independent human decision',()=>{
  const page=read((code==='en'?'':code+'/')+'index.html');staticCheck(page,v);
  assert.throws(()=>staticCheck(page.replace(v.href,'https://ziontechgroup.com/'),v));
  assert.throws(()=>staticCheck(page.replace('id="procurement-scope-link"','data-id="procurement-scope-link"'),v));
  assert.throws(()=>staticCheck(page.replace(v.note,'Automatic payment approved'),v));
  exercise(page,v.lang);
 });
}
