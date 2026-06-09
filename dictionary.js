/*
 * english-dictionary を元にした同梱辞書（オフラインでも引ける）。
 * スキーマは MCP `english-dictionary.lookup_word` の返り値と同一です。
 * ここに無い単語はアプリが自動で Wiktionary API にフォールバックします。
 *
 * ▼ 単語を追加するには
 *   Claude Code で  english-dictionary の lookup_word を実行し、
 *   返ってきた JSON をこのオブジェクトに  "単語(小文字)": { ... }  の形で貼り付けるだけ。
 */
window.SEED_DICTIONARY = {
  "ubiquitous": {
    "word": "ubiquitous",
    "pos": ["adjective"],
    "pronunciation": [
      { "lang": "uk", "pron": "/juːˈbɪk.wɪ.təs/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/uk_pron/u/ukt/uktyp/uktypho019.mp3" },
      { "lang": "us", "pron": "/juːˈbɪk.wə.t̬əs/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/us_pron/u/ust/ustwi/ustwick023.mp3" }
    ],
    "definition": [
      { "pos": "adjective", "text": "seeming to be everywhere", "translation": "普遍存在的，似乎无处不在的", "example": [
        { "text": "Leather is very much in fashion this season, as is the ubiquitous denim.", "translation": "皮装在这个季节非常流行，当然牛仔服也似乎无处不在。" },
        { "text": "The mobile phone, that most ubiquitous of consumer-electronic appliances, is about to enter a new age.", "translation": "作为使用最普遍的消费电器，手机将进入一个新时代。" }
      ]}
    ]
  },
  "resilient": {
    "word": "resilient",
    "pos": ["adjective"],
    "pronunciation": [
      { "lang": "uk", "pron": "/rɪˈzɪl.i.ənt/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/uk_pron/u/ukr/ukres/ukresid009.mp3" },
      { "lang": "us", "pron": "/rɪˈzɪl.jənt/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/us_pron/r/res/resil/resilient.mp3" }
    ],
    "definition": [
      { "pos": "adjective", "text": "able to quickly return to its usual shape after being bent, stretched, or pressed", "translation": "有弹性的；能复原的；有复原力的；适应性强的", "example": [
        { "text": "This rubber ball is very resilient and immediately springs back into shape.", "translation": "这种橡胶球很有弹性，可以立即恢复原来的形状。" }
      ]}
    ]
  },
  "meticulous": {
    "word": "meticulous",
    "pos": ["adjective"],
    "pronunciation": [
      { "lang": "uk", "pron": "/məˈtɪk.jə.ləs/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/uk_pron/u/ukm/ukmet/ukmetap028.mp3" },
      { "lang": "us", "pron": "/məˈtɪk.jə.ləs/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/us_pron/m/met/metic/meticulous.mp3" }
    ],
    "definition": [
      { "pos": "adjective", "text": "very careful and with great attention to every detail", "translation": "严谨的，一丝不苟的；非常注意细节的", "example": [
        { "text": "Many hours of meticulous preparation have gone into writing the book.", "translation": "为写此书，已投入了大量时间做细致的前期准备。" }
      ]}
    ]
  },
  "inevitable": {
    "word": "inevitable",
    "pos": ["adjective"],
    "pronunciation": [
      { "lang": "uk", "pron": "/ɪˈnev.ɪ.tə.bəl/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/uk_pron/u/uki/ukine/ukineff020.mp3" },
      { "lang": "us", "pron": "/ˌɪnˈev.ə.t̬ə.bəl/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/us_pron/e/eus/eus72/eus72405.mp3" }
    ],
    "definition": [
      { "pos": "adjective", "text": "certain to happen and unable to be avoided or prevented", "translation": "不可避免的;必然发生的", "example": [
        { "text": "The accident was the inevitable consequence/result/outcome of carelessness.", "translation": "这一事故是粗心导致的必然结果。" }
      ]},
      { "pos": "adjective", "text": "something that is certain to happen and cannot be prevented", "translation": "不可避免的情况;逃避不了的事实", "example": [
        { "text": "Eventually the inevitable happened and he had a heart attack.", "translation": "最终不可避免的情况还是发生了，他心脏病发作。" }
      ]}
    ]
  },
  "ambiguous": {
    "word": "ambiguous",
    "pos": ["adjective"],
    "pronunciation": [
      { "lang": "uk", "pron": "/æmˈbɪɡ.ju.əs/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/uk_pron/u/uka/ukama/ukamalg026.mp3" },
      { "lang": "us", "pron": "/æmˈbɪɡ.ju.əs/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/us_pron/a/amb/ambig/ambiguous.mp3" }
    ],
    "definition": [
      { "pos": "adjective", "text": "having or expressing more than one possible meaning, sometimes intentionally", "translation": "含糊不清的;引起歧义的，模棱两可的;不明确的", "example": [
        { "text": "His reply to my question was somewhat ambiguous.", "translation": "他对我的提问回答得有些含糊不清。" },
        { "text": "The wording of the agreement is ambiguous.", "translation": "该协议的措词模棱两可。" }
      ]}
    ]
  },
  "pragmatic": {
    "word": "pragmatic",
    "pos": ["adjective"],
    "pronunciation": [
      { "lang": "uk", "pron": "/præɡˈmæt.ɪk/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/uk_pron/u/ukp/ukpr_/ukpr___011.mp3" },
      { "lang": "us", "pron": "/præɡˈmæt̬.ɪk/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/us_pron/p/pra/pragm/pragmatic.mp3" }
    ],
    "definition": [
      { "pos": "adjective", "text": "solving problems in a sensible way that suits the conditions that really exist now, rather than obeying fixed theories, ideas, or rules", "translation": "讲究实际的，重实效的;实用主义的", "example": [
        { "text": "In business, the pragmatic approach to problems is often more successful than an idealistic one.", "translation": "在商业活动中，解决问题用实际的方法往往比空想更有成效。" }
      ]}
    ]
  },
  "mitigate": {
    "word": "mitigate",
    "pos": ["verb"],
    "pronunciation": [
      { "lang": "uk", "pron": "/ˈmɪt.ɪ.ɡeɪt/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/uk_pron/u/ukm/ukmis/ukmiste022.mp3" },
      { "lang": "us", "pron": "/ˈmɪt̬.ə.ɡeɪt/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/us_pron/m/mit/mitig/mitigate.mp3" }
    ],
    "definition": [
      { "pos": "verb", "text": "to make something less harmful, unpleasant, or bad", "translation": "使缓和；减轻（危害等）", "example": [
        { "text": "It is unclear how to mitigate the effects of tourism on the island.", "translation": "还不清楚如何缓解旅游业对这个岛屿的影响。" }
      ]}
    ]
  },
  "eloquent": {
    "word": "eloquent",
    "pos": ["adjective"],
    "pronunciation": [
      { "lang": "uk", "pron": "/ˈel.ə.kwənt/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/uk_pron/u/uke/ukeli/ukelimi026.mp3" },
      { "lang": "us", "pron": "/ˈel.ə.kwənt/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/us_pron/e/elo/eloqu/eloquent.mp3" }
    ],
    "definition": [
      { "pos": "adjective", "text": "giving a clear, strong message", "translation": "雄辩的，有说服力的", "example": [
        { "text": "She made an eloquent appeal for action.", "translation": "她发表了富有说服力的演讲，呼吁采取行动。" }
      ]}
    ]
  },
  "coherent": {
    "word": "coherent",
    "pos": ["adjective"],
    "pronunciation": [
      { "lang": "uk", "pron": "/kəʊˈhɪə.rənt/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/uk_pron/u/ukc/ukcoh/ukcohab005.mp3" },
      { "lang": "us", "pron": "/koʊˈhɪr.ənt/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/us_pron/c/coh/coher/coherent.mp3" }
    ],
    "definition": [
      { "pos": "adjective", "text": "If an argument, set of ideas, or a plan is coherent, it is clear and carefully considered, and each part of it connects or follows in a natural or reasonable way.", "translation": "（论据、观点、计划）有条理的，连贯的，前后一致的", "example": [] },
      { "pos": "adjective", "text": "If someone is coherent, you can understand what that person says.", "translation": "（讲话）条理清晰的，清楚明白的", "example": [
        { "text": "When she calmed down, she was more coherent.", "translation": "她冷静下来后，讲话有条理多了。" }
      ]}
    ]
  },
  "robust": {
    "word": "robust",
    "pos": ["adjective"],
    "pronunciation": [
      { "lang": "uk", "pron": "/rəʊˈbʌst/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/uk_pron/u/ukr/ukrob/ukrobot003.mp3" },
      { "lang": "us", "pron": "/roʊˈbʌst/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/us_pron/r/rob/robus/robust.mp3" }
    ],
    "definition": [
      { "pos": "adjective", "text": "(of a person or animal) strong and healthy, or (of an object or system) strong and unlikely to break or fail", "translation": "（人或动物）强壮的，茁壮的;（东西或系统）坚固的，耐用的，结实的", "example": [
        { "text": "He looks robust and healthy enough.", "translation": "他看起来非常强壮健康。" },
        { "text": "a robust economy", "translation": "蓬勃发展的经济" }
      ]}
    ]
  },
  "plausible": {
    "word": "plausible",
    "pos": ["adjective"],
    "pronunciation": [
      { "lang": "uk", "pron": "/ˈplɔː.zə.bəl/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/uk_pron/u/ukp/ukpla/ukplate017.mp3" },
      { "lang": "us", "pron": "/ˈplɑː.zə.bəl/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/us_pron/p/pla/plaus/plausible.mp3" }
    ],
    "definition": [
      { "pos": "adjective", "text": "seeming likely to be true, or able to be believed", "translation": "貌似真实（或可信）的", "example": [
        { "text": "a plausible explanation/excuse", "translation": "貌似有理的解释／借口" }
      ]},
      { "pos": "adjective", "text": "A plausible person appears to be honest and telling the truth, even if they are not.", "translation": "花言巧语的，巧舌如簧的", "example": [
        { "text": "a plausible salesman", "translation": "能说会道的推销员" }
      ]}
    ]
  },
  "comprehensive": {
    "word": "comprehensive",
    "pos": ["adjective"],
    "pronunciation": [
      { "lang": "uk", "pron": "/ˌkɒm.prɪˈhen.sɪv/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/uk_pron/u/ukc/ukcom/ukcompl026.mp3" },
      { "lang": "us", "pron": "/ˌkɑːm.prəˈhen.sɪv/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/us_pron/c/com/compr/comprehensive.mp3" }
    ],
    "definition": [
      { "pos": "adjective", "text": "complete and including everything that is necessary", "translation": "全面的；综合的；包罗万象的；详尽的", "example": [
        { "text": "We offer you a comprehensive training in all aspects of the business.", "translation": "我们向你提供这个行业各方面的综合培训。" },
        { "text": "Is this list comprehensive or are there some names missing?", "translation": "这份名单是完整的还是遗漏了一些名字？" }
      ]}
    ]
  },
  "nuance": {
    "word": "nuance",
    "pos": ["noun"],
    "pronunciation": [
      { "lang": "uk", "pron": "/ˈnjuː.ɑːns/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/uk_pron/u/ukn/uknow/uknowac012.mp3" },
      { "lang": "us", "pron": "/ˈnuː.ɑːns/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/us_pron/n/nua/nuanc/nuance.mp3" }
    ],
    "definition": [
      { "pos": "noun", "text": "a very slight difference in appearance, meaning, sound, etc.", "translation": "（外表、意义、声音等的）细微差别", "example": [
        { "text": "The painter has managed to capture every nuance of the woman's expression.", "translation": "画家对这个女子面部表情的刻画细致入微。" },
        { "text": "Linguists explore the nuances of language.", "translation": "语言学家研究语言的细微差别。" }
      ]}
    ]
  },
  "scrutinize": {
    "word": "scrutinize",
    "pos": ["verb"],
    "pronunciation": [
      { "lang": "uk", "pron": "/ˈskruː.tɪ.naɪz/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/uk_pron/u/uks/ukscr/ukscrum009.mp3" },
      { "lang": "us", "pron": "/ˈskruː.t̬ən.aɪz/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/us_pron/e/eus/eus74/eus74109.mp3" }
    ],
    "definition": [
      { "pos": "verb", "text": "to examine something very carefully in order to discover information", "translation": "细看，仔细审查", "example": [
        { "text": "He scrutinized the men's faces carefully/closely, trying to work out who was lying.", "translation": "他仔细端详这些男人的脸，想弄清谁在撒谎。" }
      ]}
    ]
  },
  "prevalent": {
    "word": "prevalent",
    "pos": ["adjective"],
    "pronunciation": [
      { "lang": "uk", "pron": "/ˈprev.əl.ənt/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/uk_pron/u/ukp/ukpre/ukprete017.mp3" },
      { "lang": "us", "pron": "/ˈprev.əl.ənt/", "url": "https://dictionary.cambridge.org/us/media/english-chinese-simplified/us_pron/p/pre/preva/prevalent.mp3" }
    ],
    "definition": [
      { "pos": "adjective", "text": "existing very commonly or happening often", "translation": "流行的，盛行的，普遍的", "example": [
        { "text": "These diseases are more prevalent among young children.", "translation": "这些疾病在幼儿中更普遍。" },
        { "text": "Trees are dying in areas where acid rain is most prevalent.", "translation": "在酸雨非常严重的地区，树木正面临枯死。" }
      ]}
    ]
  }
};
